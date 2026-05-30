import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Svg, {
  ClipPath,
  Defs,
  LinearGradient,
  Polygon,
  Stop,
  Image as SvgImage,
} from "react-native-svg";
import { getLessonProgress } from "../../utils/progressStorage";

type Lesson = {
  id: number;
  title: string;
  arabicLetters: string;
  unlocked: boolean;
  completed: boolean;
  gradientColors: string[];
  imageSource: number;
};

type HexagonalIconProps = {
  colors: string[];
  isLocked: boolean;
  imageSource: number;
};

const ShaddahScreen = () => {
  const router = useRouter();
  const [headerHeight, setHeaderHeight] = useState(0);
  const [showStickyTitle, setShowStickyTitle] = useState(false);

  const initialLessons: Lesson[] = [
    {
      id: 1,
      title: "Lesson 1",
      arabicLetters: "( ن and ف)",
      unlocked: true,
      completed: false,
      gradientColors: ["#FF8C42", "#FFB366"],
      imageSource: require("@/assets/images/letterLesson1.jpg"),
    },
    {
      id: 2,
      title: "Lesson 2",
      arabicLetters: "( ب and م )",
      unlocked: false,
      completed: false,
      gradientColors: ["#90EE90", "#98FB98"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 3,
      title: "Lesson 3",
      arabicLetters: "(ع and غ)",
      unlocked: false,
      completed: false,
      gradientColors: ["#D2B48C", "#DEB887"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 4,
      title: "Lesson 4",
      arabicLetters: "(د and  ت)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 5,
      title: "Lesson 5",
      arabicLetters: "(س and ش)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 6,
      title: "Lesson 6",
      arabicLetters: "(ر and ز)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 7,
      title: "Lesson 7",
      arabicLetters: "(ص and ض)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 8,
      title: "Lesson 8",
      arabicLetters: "(ط and ظ)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 9,
      title: "Lesson 9",
      arabicLetters: "( ك and  ق)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 10,
      title: "Lesson 10",
      arabicLetters: "( و and  ل)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 11,
      title: "Lesson 11",
      arabicLetters: "( ه and ح)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 12,
      title: "Lesson 12",
      arabicLetters: "( ث and  ذ)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 13,
      title: "Lesson 13",
      arabicLetters: "(خ and غ)",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
    {
      id: 14,
      title: "Lesson 14",
      arabicLetters: "(Mixed pr... ",
      unlocked: false,
      completed: false,
      gradientColors: ["#B0C4DE", "#B0C4DE"],
      imageSource: require("@/assets/images/Letterlesson2.jpg"),
    },
  ];

  const [lessons, setLessons] = useState(initialLessons);

  useFocusEffect(
    React.useCallback(() => {
      loadProgress();
    }, [])
  );

  const loadProgress = async () => {
    try {
      const progress = await getLessonProgress();
      const categoryProgress = progress["shaddah"] || {};
      const updatedLessons = initialLessons.map((lesson) => ({
        ...lesson,
        unlocked: categoryProgress[lesson.id]?.unlocked ?? lesson.id === 1,
        completed: categoryProgress[lesson.id]?.completed ?? false,
      }));
      setLessons(updatedLessons);
    } catch (error) {
      console.error("Error loading progress:", error);
    }
  };

  const handleStartLesson = (lessonId: number) => {
    router.push(`./Shaddah-content?lessonId=${lessonId}&wordIndex=0`);
  };

  const HexagonalIcon = ({
    colors,
    isLocked,
    imageSource,
  }: HexagonalIconProps) => (
    <View style={styles.hexagonWrapper}>
      <Svg height="70" width="70" viewBox="0 0 100 100">
        <Defs>
          <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0" stopColor={colors[0]} stopOpacity="1" />
            <Stop offset="1" stopColor={colors[1]} stopOpacity="1" />
          </LinearGradient>
          <ClipPath id="clip">
            <Polygon points="50,0 93,25 93,75 50,100 7,75 7,25" />
          </ClipPath>
        </Defs>

        <Polygon points="50,0 93,25 93,75 50,100 7,75 7,25" fill="url(#grad)" />
        <SvgImage
          href={imageSource}
          width="100"
          height="100"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#clip)"
        />
      </Svg>

      {isLocked && (
        <Ionicons
          name="lock-closed"
          size={24}
          color="#000"
          style={styles.lockIcon}
        />
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        stickyHeaderIndices={[1]}
        onScroll={(e) => {
          const y = e.nativeEvent.contentOffset.y;
          setShowStickyTitle(y > headerHeight);
        }}
        scrollEventThrottle={16}
      >
        <View onLayout={(e) => setHeaderHeight(e.nativeEvent.layout.height)}>
          <ImageBackground
            source={require("@/assets/images/shaddah.jpg")}
            style={styles.header}
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back-outline" size={30} color="#000" />
            </TouchableOpacity>
            <View style={styles.headerContent}>
              <Text style={styles.title}>Shaddah</Text>
              <Text style={styles.subtitle}>14 lessons</Text>
            </View>
          </ImageBackground>
        </View>

        <View style={styles.stickyContainer}>
          {showStickyTitle && (
            <View style={styles.stickyHeaderRow}>
              <TouchableOpacity onPress={() => router.back()}>
                <Ionicons name="arrow-back-outline" size={30} color="#000" />
              </TouchableOpacity>
              <Text style={styles.stickyText}>Shaddah</Text>
            </View>
          )}
        </View>

        {lessons.map((lesson) => (
          <View key={lesson.id} style={styles.lessonItem}>
            <View style={styles.lessonContent}>
              <HexagonalIcon
                colors={lesson.gradientColors}
                isLocked={!lesson.unlocked}
                imageSource={lesson.imageSource}
              />
              <View style={styles.lessonText}>
                <View style={styles.lessonTextRow}>
                  <Text
                    style={[
                      styles.lessonTitle,
                      !lesson.unlocked && styles.lessonTitleDisabled,
                    ]}
                  >
                    {lesson.title}
                  </Text>
                  <Text
                    style={[
                      styles.arabicLetters,
                      !lesson.unlocked && styles.arabicLettersDisabled,
                    ]}
                  >
                    {lesson.arabicLetters}
                  </Text>
                </View>
              </View>
            </View>
            {lesson.unlocked && !lesson.completed && (
              <TouchableOpacity
                style={styles.startButton}
                onPress={() => handleStartLesson(lesson.id)}
              >
                <Text style={styles.startButtonText}>Start lesson</Text>
              </TouchableOpacity>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  header: {
    backgroundColor: "#FEF5EE",
    paddingTop: 85,
    paddingBottom: 30,
    paddingHorizontal: 20,
    marginTop: 30,
    height: 250,
  },
  backButton: { position: "absolute", top: 20, left: 20, zIndex: 1 },
  headerContent: { marginTop: 40, marginBottom: 20 },
  title: { fontSize: 28, fontWeight: "bold", color: "#333", marginBottom: 5 },
  subtitle: { fontSize: 16, color: "#666", marginBottom: 15 },
  stickyContainer: { backgroundColor: "#EAF7FD" },
  stickyHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  stickyText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    flex: 1,
    textAlign: "center",
  },
  lessonItem: {
    flexDirection: "column",
    alignItems: "flex-start",
    paddingVertical: 20,
    paddingHorizontal: 15,
    backgroundColor: "#FFFFFF",
  },
  lessonContent: { flexDirection: "row", alignItems: "center", flex: 1 },
  hexagonWrapper: {
    width: 100,
    height: 100,
    marginRight: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  lockIcon: { position: "absolute" },
  lessonText: { flex: 1, marginLeft: 10 },
  lessonTextRow: { flexDirection: "row", alignItems: "center" },
  lessonTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginRight: 10,
  },
  lessonTitleDisabled: { color: "#999" },
  arabicLetters: { fontSize: 14, color: "#666" },
  arabicLettersDisabled: { color: "#999" },
  startButton: {
    marginLeft: 120,
    backgroundColor: "#FF8C42",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    bottom: 10,
    alignSelf: "flex-start",
  },
  startButtonText: { color: "#FFF", fontSize: 14, fontWeight: "600" },
});

export default ShaddahScreen;
