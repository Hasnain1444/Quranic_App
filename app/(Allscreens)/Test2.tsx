import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  completeLessonAndUnlockNext,
  incrementQuizScore,
} from "../../utils/progressStorage";

type TrueFalseQuestion = {
  type: "trueFalse";
  arabicWord: string;
  translation: string;
  correctAnswer: boolean;
};

type TapPairsQuestion = {
  type: "tapPairs";
  instruction: string;
  pairs: Array<{ id: number; arabic: string; english: string }>;
};

type QuizQuestion = TrueFalseQuestion | TapPairsQuestion;

const quizData: QuizQuestion[] = [
  {
    type: "trueFalse",
    arabicWord: "التي",
    translation: "the one who",
    correctAnswer: true,
  },
  {
    type: "tapPairs",
    instruction: "Tap the pairs",
    pairs: [
      { id: 1, arabic: "مِن", english: "from" },
      { id: 2, arabic: "رَبِّهَا", english: "her lord" },
      { id: 3, arabic: "وَ", english: "and" },
      { id: 4, arabic: "التي", english: "the one who" },
      { id: 5, arabic: "عِمْرَانَ", english: "Imran" },
      { id: 6, arabic: "كَانَتْ", english: "was" },
    ],
  },
];

const Test2Screen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const lessonId = params.lessonId ? parseInt(params.lessonId as string) : 1;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<boolean | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<number[]>([]);
  const [showContinue, setShowContinue] = useState(false);

  const currentQuiz = quizData[currentQuestionIndex];

  React.useEffect(() => {
    setSelectedAnswer(null);
    setMatchedPairs([]);
    setShowContinue(false);
  }, [currentQuestionIndex]);

  const handleTrueFalse = (answer: boolean) => {
    if (currentQuiz.type === "trueFalse") {
      setSelectedAnswer(answer);
      if (answer === currentQuiz.correctAnswer) {
        // Increment score for correct answer
        incrementQuizScore(1);
        setShowContinue(true);
      }
    }
  };

  const handlePairTap = (pairId: number) => {
    if (matchedPairs.includes(pairId)) {
      return; // Already matched
    }

    const newMatched = [...matchedPairs, pairId];
    setMatchedPairs(newMatched);

    if (
      currentQuiz.type === "tapPairs" &&
      newMatched.length === currentQuiz.pairs.length
    ) {
      // Increment score when all pairs matched correctly
      incrementQuizScore(1);
      setShowContinue(true);
    }
  };

  const handleContinue = async () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      console.log("Test2: All questions complete! LessonId:", lessonId);
      console.log("Test2: Unlocking next lesson after:", lessonId);
      await completeLessonAndUnlockNext("maryam", lessonId);
      console.log("Test2: Navigation to Maryam_Extend");
      router.push("/(Allscreens)/Maryam_Extend");
    }
  };

  const progress = (currentQuestionIndex + 1) / quizData.length;

  // Render True/False Question
  if (currentQuiz.type === "trueFalse") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={28} color="#444" />
          </TouchableOpacity>
          <View style={styles.progressContainer}>
            <View style={[styles.progressFill, { flex: progress }]} />
            <View style={[styles.progressEmpty, { flex: 1 - progress }]} />
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.arabicWord}>{currentQuiz.arabicWord}</Text>

          <Text style={styles.translation}>"{currentQuiz.translation}"</Text>

          <Text style={styles.instruction}>Choose the correct answer:</Text>

          <View style={styles.tfButtonsContainer}>
            <TouchableOpacity
              style={[
                styles.tfButton,
                styles.trueButton,
                selectedAnswer === true && styles.tfButtonSelected,
              ]}
              onPress={() => handleTrueFalse(true)}
              disabled={showContinue}
            >
              <Text
                style={[
                  styles.tfButtonText,
                  selectedAnswer === true && styles.tfButtonTextSelected,
                ]}
              >
                True
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tfButton,
                styles.falseButton,
                selectedAnswer === false && styles.tfButtonSelected,
              ]}
              onPress={() => handleTrueFalse(false)}
              disabled={showContinue}
            >
              <Text
                style={[
                  styles.tfButtonText,
                  selectedAnswer === false && styles.tfButtonTextSelected,
                ]}
              >
                False
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {showContinue && (
          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
          >
            <Text style={styles.continueText}>Continue</Text>
            <Ionicons name="arrow-forward" size={24} color="#FFF" />
          </TouchableOpacity>
        )}
      </SafeAreaView>
    );
  }

  // Render Tap the Pairs Question
  if (currentQuiz.type === "tapPairs") {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="close" size={28} color="#444" />
          </TouchableOpacity>
          <View style={styles.progressContainer}>
            <View style={[styles.progressFill, { flex: progress }]} />
            <View style={[styles.progressEmpty, { flex: 1 - progress }]} />
          </View>
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Instruction */}
          <Text style={styles.tapInstruction}>{currentQuiz.instruction}</Text>

          {/* Pairs Grid */}
          <View style={styles.pairsGrid}>
            {currentQuiz.pairs.map((pair) => (
              <TouchableOpacity
                key={pair.id}
                style={[
                  styles.pairCard,
                  matchedPairs.includes(pair.id) && styles.pairCardMatched,
                ]}
                onPress={() => handlePairTap(pair.id)}
                disabled={matchedPairs.includes(pair.id)}
              >
                <Text
                  style={[
                    styles.pairText,
                    matchedPairs.includes(pair.id) && styles.pairTextMatched,
                  ]}
                >
                  {pair.id % 2 === 1 ? pair.english : pair.arabic}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* Continue Button */}
        {showContinue && (
          <TouchableOpacity
            style={styles.continueButton}
            onPress={handleContinue}
          >
            <Text style={styles.continueText}>Continue</Text>
            <Ionicons name="arrow-forward" size={24} color="#FFF" />
          </TouchableOpacity>
        )}
      </SafeAreaView>
    );
  }

  return null;
};

export default Test2Screen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },
  progressContainer: {
    flex: 1,
    height: 8,
    flexDirection: "row",
    borderRadius: 4,
    overflow: "hidden",
    backgroundColor: "#E0E0E0",
    marginLeft: 12,
  },
  progressFill: { backgroundColor: "#58C9D4" },
  progressEmpty: { backgroundColor: "transparent" },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  arabicWord: {
    fontSize: 72,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },
  translation: {
    fontSize: 24,
    color: "#666",
    marginBottom: 60,
    textAlign: "center",
  },
  instruction: {
    fontSize: 16,
    color: "#888",
    marginBottom: 30,
    textAlign: "center",
  },
  tfButtonsContainer: { width: "100%", paddingHorizontal: 20 },
  tfButton: {
    width: "100%",
    paddingVertical: 18,
    borderRadius: 15,
    marginVertical: 10,
    alignItems: "center",
    borderWidth: 2,
  },
  trueButton: { backgroundColor: "#E8F8F5", borderColor: "#58C9D4" },
  falseButton: { backgroundColor: "#F5F5F5", borderColor: "#DDD" },
  tfButtonSelected: { backgroundColor: "#58C9D4" },
  tfButtonText: { fontSize: 20, fontWeight: "600", color: "#333" },
  tfButtonTextSelected: { color: "#FFF" },
  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },
  tapInstruction: {
    fontSize: 22,
    fontWeight: "600",
    color: "#333",
    textAlign: "center",
    marginVertical: 30,
  },
  pairsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
  },
  pairCard: {
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 15,
    minWidth: "28%",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  pairCardMatched: { backgroundColor: "#58C9D4" },
  pairText: {
    fontSize: 18,
    fontWeight: "500",
    color: "#333",
    textAlign: "center",
  },
  pairTextMatched: { color: "#FFF" },
  continueButton: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: "#4CAF50",
    paddingVertical: 16,
    borderRadius: 30,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  continueText: { color: "#fff", fontSize: 18, fontWeight: "700" },
});
