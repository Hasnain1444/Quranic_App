import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  LayoutAnimation,
  Platform,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  UIManager,
  View,
} from "react-native";
import { incrementQuizScore } from "../../utils/progressStorage";

if (Platform.OS === "android" && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const quizData = [
  {
    type: "wordMatch",
    arabicText: ["ومريم", "ابنت", "عمران", "التي", "أحصنت", "فرجها"],
    highlightIndex: 0,
    placeholders: 4,
    reference: "The Prohibition (At-Tahrim) [66:12]",
    options: ["what", "Imran", "And", "was", "Maryam", "her Lord", "the one who", "From"],
    correctAnswer: ["And", "Maryam", "the one who", "Imran"],
    autoTranslations: [
      null, 
      "Maryam, the daughter of Imran", 
      "who guarded her chastity", 
      "who guarded her chastity", 
      "who guarded her chastity", 
      "who guarded her chastity"
    ] // Auto-translations for each word
  },
  {
    type: "wordMatch",
    arabicText: ["إذ", "قالت", "امرأت", "عمران"],
    highlightIndex: 1,
    placeholders: 3,
    reference: "Al Imran [3:35]",
    options: ["When", "said", "the wife", "of Imran", "her lord", "and", "from"],
    correctAnswer: ["said", "the wife", "of Imran"],
    autoTranslations: [
      "When", 
      null, 
      "the wife of Imran", 
      "the wife of Imran"
    ] // Auto-translations for each word
  },
  {
    type: "wordMatch",
    arabicText: ["رب", "إني", "نذرت", "لك"],
    highlightIndex: 0,
    placeholders: 3,
    reference: "Al Imran [3:35]",
    options: ["My Lord", "I have", "vowed", "to You", "what", "is in", "my womb"],
    correctAnswer: ["My Lord", "I have", "vowed"],
    autoFill: ["to You"], // Auto-fill words after manual selection
    translation: "I have vowed to You", // Translation to show after auto-fill
    autoTranslations: [
      null, 
      "My Lord, indeed I", 
      "have vowed", 
      "to You"
    ] // Auto-translations for each word
  },
];

const TestScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const lessonId = params.lessonId ? parseInt(String(params.lessonId), 10) : 1;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedWords, setSelectedWords] = useState<Array<string>>([]);
  const [availableOptions, setAvailableOptions] = useState<Array<string>>([]);
  const [showContinue, setShowContinue] = useState(false);
  const [shakeWrong, setShakeWrong] = useState(false);

  // ⭐ NEW: dynamic highlight state
  const [dynamicHighlightIndex, setDynamicHighlightIndex] = useState<number | null>(null);

  // NEW: state for showing translation
  const [showTranslation, setShowTranslation] = useState<string | null>(null);
  
  // NEW: state for auto translations
  const [autoTranslations, setAutoTranslations] = useState<Array<string | null>>([]);

  const currentQuiz = quizData[currentQuestionIndex];

  useEffect(() => {
    if (currentQuiz && currentQuiz.type === "wordMatch") {
      setAvailableOptions([...currentQuiz.options]);
    }
  }, [currentQuestionIndex, currentQuiz]);

  useEffect(() => {
    setSelectedWords([]);
    setShowContinue(false);
    setShakeWrong(false);
    setDynamicHighlightIndex(null);
    setShowTranslation(null); // Reset translation on question change
    // Initialize auto translations for current question
    if (currentQuiz && currentQuiz.autoTranslations) {
      setAutoTranslations([...currentQuiz.autoTranslations]);
    } else {
      setAutoTranslations(Array(currentQuiz?.arabicText?.length || 0).fill(null));
    }
  }, [currentQuestionIndex]);

  const handleWordSelect = (word: any) => {
    if (showContinue) return;

    const newSelected = [...selectedWords, word];

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    setSelectedWords(newSelected);
    setAvailableOptions((prev) => prev.filter((w) => w !== word));

    // ⭐ Dynamic highlight mapping
    const correctIndex = currentQuiz.correctAnswer.indexOf(word);
    if (correctIndex !== -1) {
      setDynamicHighlightIndex(correctIndex);
      
      // NEW: Auto-highlight the next word if it exists
      if (correctIndex + 1 < currentQuiz.arabicText.length) {
        // We don't need to do anything here as the highlight logic is handled in the render
      }
    }

    // NEW: Show auto-translation for the next word
    if (currentQuiz.autoTranslations && correctIndex !== -1) {
      const nextIndex = correctIndex + 1;
      if (nextIndex < currentQuiz.autoTranslations.length) {
        // Auto-translation will be shown in the render function
      }
    }

    if (newSelected.length === currentQuiz.correctAnswer.length) {
      const isCorrect = newSelected.every((w, i) => w === currentQuiz.correctAnswer[i]);

      if (isCorrect) {
        incrementQuizScore(1);
        
        // NEW: If there are auto-fill words, add them and show translation
        if (currentQuiz.autoFill && currentQuiz.autoFill.length > 0) {
          const updatedSelected = [...newSelected, ...currentQuiz.autoFill];
          setSelectedWords(updatedSelected);
          setShowTranslation(currentQuiz.translation || null);
          // Update highlight to the last auto-filled word
          setDynamicHighlightIndex(currentQuiz.highlightIndex + updatedSelected.length - 1);
        }
        
        setShowContinue(true);
      } else {
        setDynamicHighlightIndex(null);

        setShakeWrong(true);
        setTimeout(() => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          setSelectedWords([]);
          setAvailableOptions([...currentQuiz.options]);
          setShakeWrong(false);
        }, 900);
      }
    }
  };

  const handleRemoveSelected = (index: number) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    const removed = selectedWords[index];
    const newSelected = selectedWords.filter((_, i) => i !== index);
    setSelectedWords(newSelected);
    setAvailableOptions((prev) => [...prev, removed]);
    setShowContinue(false);
    setDynamicHighlightIndex(null);
    setShowTranslation(null); // Hide translation if removing
  };

  const handleContinue = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      router.push({
        pathname: "/(Allscreens)/TestPic2",
        params: { lessonId: lessonId.toString() },
      });
    }
  };

  const progress = (currentQuestionIndex + 1) / quizData.length;

  if (!currentQuiz) return null;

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
        <Text style={styles.questionCounter}>
          Question {currentQuestionIndex + 1} of {quizData.length}
        </Text>

        {/* 🔵 Arabic text with dynamic highlight */}
        <View style={styles.arabicContainer}>
          {currentQuiz.arabicText.map((word, index) => {
            const isHighlighted =
              dynamicHighlightIndex !== null
                ? index === currentQuiz.highlightIndex + dynamicHighlightIndex
                : index === currentQuiz.highlightIndex;

            return (
              <Text
                key={index}
                style={[styles.arabicWord, isHighlighted && styles.arabicWordHighlight]}
              >
                {word}{" "}
              </Text>
            );
          })}
        </View>

        {/* Drop Area */}
        <View style={[styles.translationBox, shakeWrong && styles.shakeBox]}>
          {selectedWords.length === 0 ? (
            <View style={styles.placeholdersEmpty}>
              <Text style={styles.placeholderHint}>Tap words below</Text>
            </View>
          ) : (
            <View style={styles.selectedRow}>
              {selectedWords.map((w, idx) => {
                // Check if this word is an auto-filled word
                const isAutoFilled = currentQuiz.autoFill && currentQuiz.autoFill.includes(w) && 
                                     idx >= currentQuiz.correctAnswer.length;
                
                return isAutoFilled ? (
                  // Render auto-filled words as small grey text without boxes
                  <Text key={`${w}-${idx}`} style={styles.autoFillText}>
                    {w}
                  </Text>
                ) : (
                  // Render manually selected words in boxes as before
                  <TouchableOpacity
                    key={`${w}-${idx}`}
                    onPress={() => handleRemoveSelected(idx)}
                    style={styles.selectedTile}
                  >
                    <Text style={styles.selectedTileText}>{w}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
          {/* Show auto-translation when it's the next word's turn */}
          {dynamicHighlightIndex !== null && 
           currentQuiz.autoTranslations && 
           currentQuiz.autoTranslations[dynamicHighlightIndex + 1] && (
            <Text style={styles.autoTranslationText}>
              {currentQuiz.autoTranslations[dynamicHighlightIndex + 1]}
            </Text>
          )}
        </View>

        <Text style={styles.referenceText}>{currentQuiz.reference}</Text>

        {/* NEW: Show translation if available */}
        {showTranslation && (
          <Text style={styles.translationText}>{showTranslation}</Text>
        )}

        {/* Word options */}
        <View style={styles.optionsContainer}>
          {availableOptions.map((option, idx) => (
            <TouchableOpacity
              key={`${option}-${idx}`}
              style={[styles.wordOption, showContinue && styles.wordOptionDisabled]}
              onPress={() => handleWordSelect(option)}
              disabled={showContinue}
            >
              <Text style={styles.wordOptionText}>{option}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {showContinue && (
        <TouchableOpacity style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

export default TestScreen;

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

  scrollContent: { paddingHorizontal: 20, paddingBottom: 100 },

  questionCounter: {
    fontSize: 16,
    fontWeight: "600",
    color: "#666",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 15,
  },

  arabicContainer: {
    flexDirection: "row-reverse",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 30,
    marginBottom: 20,
  },

  arabicWord: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#333",
    marginHorizontal: 4,
    textAlign: "center",
  },

  arabicWordHighlight: {
    color: "#4A9FE8",
  },

  translationBox: {
    minHeight: 120,
    borderWidth: 1.5,
    borderColor: "#DDD",
    borderRadius: 12,
    borderStyle: "dashed",
    marginVertical: 20,
    backgroundColor: "#FAFAFA",
    padding: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  shakeBox: {
    borderColor: "#F5A6A6",
    backgroundColor: "#FFF6F6",
  },

  placeholdersEmpty: { height: 80, justifyContent: "center", alignItems: "center" },
  placeholderHint: { color: "#999", fontSize: 14 },

  selectedRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },

  selectedTile: {
    backgroundColor: "#fff",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 14,
    marginHorizontal: 6,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: "#EEE",
  },

  selectedTileText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "600",
  },

  referenceText: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    marginVertical: 10,
  },

  // NEW: Style for translation text
  translationText: {
    fontSize: 16,
    color: "#333",
    textAlign: "center",
    marginVertical: 10,
    fontStyle: "italic",
  },

  // NEW: Style for auto-translation text (simple grey text)
  autoTranslationText: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    marginTop: 10,
  },
  
  // NEW: Style for auto-fill text (small grey words without boxes)
  autoFillText: {
    fontSize: 14,
    color: "#888",
    marginHorizontal: 4,
    fontStyle: "italic",
  },
  
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginTop: 10,
  },

  wordOption: {
    backgroundColor: "#F5F5F5",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    margin: 4,
    elevation: 2,
  },
  wordOptionDisabled: { opacity: 0.5 },

  wordOptionText: { fontSize: 16, color: "#333", fontWeight: "500" },

  continueButton: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    backgroundColor: "#58C9D4",
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
    elevation: 4,
  },
  continueText: { color: "#fff", fontSize: 18, fontWeight: "700" },
});
