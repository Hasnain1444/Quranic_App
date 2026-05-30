import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import lessonsData from "../../data/lessons.json";
import {
  completeLessonAndUnlockNext,
  incrementQuizScore,
} from "../../utils/progressStorage";

const LessonContentScreen = () => {
  const router = useRouter();
  const { lessonId, wordIndex } = useLocalSearchParams();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const lesson = lessonsData.lessons.find(
    (l) => l.id === parseInt(lessonId as string)
  );
  const currentWord = lesson?.words[currentWordIndex];
  const totalWords = lesson?.words.length || 0;

  useEffect(() => {
    if (wordIndex) {
      setCurrentWordIndex(parseInt(wordIndex as string));
    }
  }, [wordIndex]);

  const playSound = async () => {
    try {
      setIsPlaying(true);

      setTimeout(() => {
        setIsPlaying(false);
      }, 1000);

      Alert.alert(
        "Sound",
        `Playing sound for: ${currentWord?.arabic} (${currentWord?.english})`
      );
    } catch (error) {
      console.log("Error playing sound:", error);
      Alert.alert("Error", "Could not play sound");
    }
  };

  const goToNextWord = async () => {
    if (currentWordIndex < totalWords - 1) {
      setCurrentWordIndex(currentWordIndex + 1);
    } else {
      // Lesson completed
      const lessonIdNum = parseInt(lessonId as string);

      // Mark lesson as complete and unlock next lesson
      await completeLessonAndUnlockNext("letters", lessonIdNum);

      // Increment quiz score
      await incrementQuizScore(1);

      Alert.alert(
        "Lesson Complete!",
        "Great job! The next lesson is now unlocked.",
        [{ text: "OK", onPress: () => router.back() }]
      );
    }
  };

  if (!lesson || !currentWord) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Lesson not found</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.closeButton}
        onPress={() => router.back()}
      >
        <Ionicons name="close" size={24} color="#666" />
      </TouchableOpacity>

      <View style={styles.progressContainer}>
        {lesson.words.map((_, index) => (
          <View
            key={index}
            style={[
              styles.progressDot,
              index === currentWordIndex
                ? styles.progressDotActive
                : styles.progressDotInactive,
            ]}
          />
        ))}
      </View>

      <View style={styles.contentContainer}>
        <View style={styles.arabicContainer}>
          <Text style={styles.arabicText}>{currentWord.arabic}</Text>
        </View>

        <View style={styles.englishContainer}>
          <Text style={styles.englishText}>"{currentWord.english}"</Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.soundButton}
          onPress={playSound}
          disabled={isPlaying}
        >
          <Ionicons
            name={isPlaying ? "volume-high" : "volume-medium"}
            size={24}
            color="#4A90E2"
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.nextButton} onPress={goToNextWord}>
          <Ionicons name="chevron-forward" size={24} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    paddingTop: 20,
  },
  closeButton: {
    position: "absolute",
    top: 20,
    left: 20,
    zIndex: 1,
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  progressContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 60,
    marginBottom: 40,
  },
  progressDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
  progressDotActive: {
    backgroundColor: "#FF8C42",
  },
  progressDotInactive: {
    backgroundColor: "#E0E0E0",
  },
  contentContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  arabicContainer: {
    marginBottom: 40,
  },
  arabicText: {
    fontSize: 120,
    fontWeight: "bold",
    color: "#333333",
    textAlign: "center",
    fontFamily: "System",
  },
  englishContainer: {
    marginBottom: 40,
  },
  englishText: {
    fontSize: 32,
    fontWeight: "600",
    color: "#333333",
    textAlign: "center",
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 40,
    paddingBottom: 40,
  },
  soundButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#E3F2FD",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  nextButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#FF8C42",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  errorText: {
    fontSize: 18,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
  },
  backButton: {
    backgroundColor: "#FF8C42",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  backButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default LessonContentScreen;
