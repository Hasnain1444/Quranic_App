import AsyncStorage from "@react-native-async-storage/async-storage";

export interface LessonProgress {
  [category: string]: {
    [lessonId: number]: {
      unlocked: boolean;
      completed: boolean;
    };
  };
}

export interface QuizProgress {
  totalScore: number;
  lastUpdated: string;
}

const PROGRESS_KEY = "@lesson_progress";
const QUIZ_KEY = "@quiz_progress";


const initializeDefaultProgress = (): LessonProgress => {
  const categories = [
    "letters",
    "twoLetters",
    "threeLetters",
    "tanween",
    "abbreviated",
    "sukun",
    "shaddah",
    "sunMoon",
    "alifMaqsurah",
    "maryam",
  ];

  const lessonCounts: { [key: string]: number } = {
    letters: 12,
    twoLetters: 10,
    threeLetters: 10,
    tanween: 10,
    abbreviated: 10,
    sukun: 10,
    shaddah: 10,
    sunMoon: 10,
    alifMaqsurah: 5,
    maryam: 12, 
  };

  console.log("Initializing default progress with counts:", lessonCounts);

  const progress: LessonProgress = {};

  categories.forEach((category) => {
    progress[category] = {};
    const count = lessonCounts[category] || 10;

    for (let i = 1; i <= count; i++) {
      progress[category][i] = {
        unlocked: i === 1, 
        completed: false,
      };
    }
  });

  return progress;
};


export const getLessonProgress = async (): Promise<LessonProgress> => {
  try {
    const data = await AsyncStorage.getItem(PROGRESS_KEY);
    if (data) {
      console.log("Loading progress from storage");
      return JSON.parse(data);
    }
   
    console.log("No saved progress found, initializing default");
    const defaultProgress = initializeDefaultProgress();
    await saveLessonProgress(defaultProgress);
    return defaultProgress;
  } catch (error) {
    console.error("Error loading progress:", error);
    return initializeDefaultProgress();
  }
};


export const saveLessonProgress = async (
  progress: LessonProgress
): Promise<void> => {
  try {
    console.log("Saving progress to storage");
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("Error saving progress:", error);
  }
};


export const completeLessonAndUnlockNext = async (
  category: string,
  lessonId: number
): Promise<void> => {
  try {
    console.log(
      `ProgressStorage: Completing lesson ${lessonId} in category ${category}`
    );
    const progress = await getLessonProgress();

    if (!progress[category]) {
      progress[category] = {};
    }

    // Mark current lesson as completed
    if (progress[category][lessonId]) {
      progress[category][lessonId].completed = true;
      console.log(`ProgressStorage: Marked lesson ${lessonId} as completed`);
    }

    // Unlock next lesson
    const nextLessonId = lessonId + 1;
    if (progress[category][nextLessonId]) {
      progress[category][nextLessonId].unlocked = true;
      console.log(`ProgressStorage: Unlocked lesson ${nextLessonId}`);
    } else {
      console.log(
        `ProgressStorage: No next lesson to unlock after ${lessonId}`
      );
    }

    await saveLessonProgress(progress);
    console.log("ProgressStorage: Progress saved successfully");
  } catch (error) {
    console.error("Error completing lesson:", error);
  }
};


export const getQuizProgress = async (): Promise<QuizProgress> => {
  try {
    const data = await AsyncStorage.getItem(QUIZ_KEY);
    if (data) {
      console.log("Loading quiz progress from storage");
      return JSON.parse(data);
    }
    console.log("No saved quiz progress found, initializing default");
    return { totalScore: 0, lastUpdated: new Date().toISOString() };
  } catch (error) {
    console.error("Error loading quiz progress:", error);
    return { totalScore: 0, lastUpdated: new Date().toISOString() };
  }
};


export const saveQuizProgress = async (score: number): Promise<void> => {
  try {
    console.log("Saving quiz progress to storage, score:", score);
    const progress: QuizProgress = {
      totalScore: score,
      lastUpdated: new Date().toISOString(),
    };
    await AsyncStorage.setItem(QUIZ_KEY, JSON.stringify(progress));
  } catch (error) {
    console.error("Error saving quiz progress:", error);
  }
};


export const incrementQuizScore = async (
  points: number = 1
): Promise<number> => {
  try {
    console.log(`Incrementing quiz score by ${points} points`);
    const current = await getQuizProgress();
    const newScore = current.totalScore + points;
    await saveQuizProgress(newScore);
    console.log(`New quiz score: ${newScore}`);
    return newScore;
  } catch (error) {
    console.error("Error incrementing quiz score:", error);
    return 0;
  }
};


export const resetAllProgress = async (): Promise<void> => {
  try {
    console.log("Resetting all progress");
    await AsyncStorage.removeItem(PROGRESS_KEY);
    await AsyncStorage.removeItem(QUIZ_KEY);
  } catch (error) {
    console.error("Error resetting progress:", error);
  }
};
