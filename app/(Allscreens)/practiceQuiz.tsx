// QuizScreen.tsx
import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
import { getQuizProgress } from "../../utils/progressStorage";

const { width } = Dimensions.get("window");
const RING_SIZE = Math.min(width * 0.55, 280);
const STROKE = 14;
const RADIUS = (RING_SIZE - STROKE) / 2;
const CIRC = Math.PI * 2 * RADIUS;

export default function QuizScreen() {
  const router = useRouter();
  const [totalScore, setTotalScore] = useState(0);

  // Load quiz score when screen comes into focus
  useFocusEffect(
    React.useCallback(() => {
      loadQuizScore();
    }, [])
  );

  const loadQuizScore = async () => {
    try {
      const progress = await getQuizProgress();
      setTotalScore(progress.totalScore);
    } catch (error) {
      console.error("Error loading quiz score:", error);
    }
  };

  // Calculate progress (0-1) based on score
  const progress = Math.min(totalScore / 100, 1); // Assuming max 100 for visual purposes
  const strokeDashoffset = CIRC - CIRC * progress;

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <View style={styles.container}>
        <View style={styles.headerRow}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => {
              try {
                router.back();
              } catch {}
            }}
          >
            <Ionicons name="arrow-back" size={26} color="#000" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Quiz</Text>
          <View style={{ width: 40 }} />
        </View>

        <View style={styles.content}>
          <Text style={styles.sectionTitle}>My words</Text>

          <View style={styles.ringWrap}>
            <Svg
              width={RING_SIZE}
              height={RING_SIZE}
              viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
            >
              <Circle
                stroke="#E9EEF0"
                fill="none"
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RADIUS}
                strokeWidth={STROKE}
              />
              <Circle
                stroke="#C9E3E1"
                fill="none"
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RADIUS}
                strokeWidth={STROKE}
                strokeDasharray={`${CIRC} ${CIRC}`}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                rotation="-90"
                origin={`${RING_SIZE / 2}, ${RING_SIZE / 2}`}
              />
            </Svg>

            {/* Ring center with dynamic score */}
            <View style={styles.ringCenter}>
              <Text style={styles.ringSmall}>Total</Text>
              <Text style={styles.ringBig}>{totalScore}</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            disabled
            style={styles.lockedButton}
          >
            <View style={styles.lockIconWrap}>
              <Ionicons name="lock-closed" size={18} color="#8B8B8B" />
            </View>
            <Text style={styles.lockedText}>Start Quiz</Text>
          </TouchableOpacity>

          <View style={styles.hintBox}>
            <Text style={styles.hintText}>
              Complete your first lesson to unlock the Quiz
            </Text>

            <View style={styles.maryamCard}>
              <Image
                source={require("@/assets/images/maryamcard.jpg")}
                style={styles.maryamImage}
              />
              <View style={styles.maryamTextWrap}>
                <Text style={styles.maryamTitle}>Maryam</Text>
                <View style={styles.progressBar} />
              </View>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#fff" },
  container: {
    flex: 1,
    paddingTop: Platform.OS === "android" ? StatusBar.currentHeight : 0,
    backgroundColor: "#fff",
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  headerTitle: {
    flex: 1,
    textAlign: "center",
    fontSize: 28,
    fontWeight: "700",
    fontFamily: Platform.OS === "ios" ? "Georgia" : undefined,
    color: "#000",
  },

  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 20,
  },

  sectionTitle: {
    marginTop: 4,
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 18,
  },

  ringWrap: {
    width: RING_SIZE,
    height: RING_SIZE,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 26,
  },
  ringCenter: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  ringSmall: { fontSize: 14, color: "#9AA0A0" },
  ringBig: { fontSize: 36, fontWeight: "700", color: "#333" },

  lockedButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFEFEF",
    width: Math.min(width * 0.82, 380),
    height: 60,
    borderRadius: 36,
    justifyContent: "center",
    marginTop: 6,
    marginBottom: 28,
    opacity: 0.95,
  },
  lockIconWrap: {
    position: "absolute",
    left: 22,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#E7E7E7",
    justifyContent: "center",
    alignItems: "center",
  },
  lockedText: {
    fontSize: 18,
    color: "#8B8B8B",
    fontWeight: "700",
  },

  hintBox: {
    marginTop: 8,
    width: "100%",
    backgroundColor: "#F3FBFB",
    borderRadius: 14,
    padding: 18,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  hintText: {
    color: "#4B9A98",
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 12,
    fontSize: 16,
  },

  maryamCard: {
    width: "100%",
    height: 84,
    borderRadius: 12,
    backgroundColor: "#69D3D6",
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
  },
  maryamImage: {
    width: 84,
    height: 84,
    borderRadius: 10,
    marginRight: 12,
    resizeMode: "cover",
  },
  maryamTextWrap: {
    flex: 1,
    justifyContent: "center",
  },
  maryamTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#022",
    marginBottom: 8,
  },
  progressBar: {
    height: 6,
    width: "60%",
    borderRadius: 6,
    backgroundColor: "rgba(255,255,255,0.45)",
  },
});
