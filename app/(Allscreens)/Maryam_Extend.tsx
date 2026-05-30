import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect } from "@react-navigation/native";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  ImageBackground,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {
  getLessonProgress,
  resetAllProgress,
} from "../../utils/progressStorage";

// Add type for CircleIcon props
const CircleIcon = ({ isLocked, imageSource }: { isLocked: boolean; imageSource: any }) => (
  <View style={styles.circleWrapper}>
    <Image source={imageSource} style={styles.circleImage} />
    {isLocked && (
      <Ionicons
        name="lock-closed"
        size={24}
        color="#FFFF"
        style={styles.lockIcon}
      />
    )}
  </View>
);

const MaryamExtendScreen = () => {
  const router = useRouter();
  const [headerHeight, setHeaderHeight] = useState(0);
  const [showStickyTitle, setShowStickyTitle] = useState(false);
  const [visible, setVisible] = useState(false);
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);

  const initialLessons = [
    {
      id: 1,
      title: "1. The Daughter of Imran",
      unlocked: true,
      completed: true,
      imageSource: require("@/assets/images/maryamcard.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 2,
      title: "2. The Birth of Maryam",
      unlocked: true,
      completed: false,
      imageSource: require("@/assets/images/Mar2.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 3,
      title: "3. The Care of Maryam",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar4.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 4,
      title: "4. Maryam's Blessings",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar5.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 5,
      title: "5. The Dua of Zakariyyah",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar6.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 6,
      title: "6. The Chosen One",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar7.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 7,
      title: "7. The Good News",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar8.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 8,
      title: "8. The Son of Maryam",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar9.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 9,
      title: "9. The Birth of Isa",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar10.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 10,
      title: "10. The Vow of Silence",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar11.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 11,
      title: "11. The City's Reaction",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar12.jpg"),
      route: "/(Allscreens)/Testpic",
    },
    {
      id: 12,
      title: "12. The Miracle",
      unlocked: false,
      completed: false,
      imageSource: require("@/assets/images/Mar13.jpg"),
      route: "/(Allscreens)/Testpic",
    },
  ];

  const [lessons, setLessons] = useState(initialLessons);

  useFocusEffect(
    React.useCallback(() => {
      console.log("Maryam_Extend: Screen focused, loading progress");
      loadProgress();
    }, [])
  );

  const loadProgress = async () => {
    const progress = await getLessonProgress();
    const categoryProgress = progress["maryam"] || {};

    console.log("Maryam Progress Loaded:", categoryProgress);

    const updatedLessons = initialLessons.map((lesson) => ({
      ...lesson,
      unlocked: categoryProgress[lesson.id]?.unlocked ?? lesson.id === 1,
      completed: categoryProgress[lesson.id]?.completed ?? false,
    }));

    console.log(
      "Updated Lessons:",
      updatedLessons.map((l) => ({
        id: l.id,
        title: l.title,
        unlocked: l.unlocked,
        completed: l.completed,
      }))
    );
    setLessons(updatedLessons);
  };

  // Add type annotation for lessonId parameter
  const handleLessonPress = (lessonId: number) => {
    setSelectedLessonId(lessonId);
    setVisible(true);
  };

  const handleResetProgress = async () => {
    console.log("Resetting all progress for testing");
    await resetAllProgress();
    loadProgress(); // Reload progress to show updated state
  };

  const handleStartLesson = () => {
    const lesson = lessons.find((l) => l.id === selectedLessonId);
    if (lesson) {
      setVisible(false);
      // Pass lessonId to the route so Test.tsx and Test2.tsx know which lesson was completed
      router.push({
        pathname: lesson.route as any,
        params: { lessonId: lesson.id.toString() },
      });
    }
  };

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
            source={require("@/assets/images/Maryam_extended.jpg")}
            style={styles.header}
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back-outline" size={30} color="#000" />
            </TouchableOpacity>
            <View style={styles.headerContent}>
              <Text style={styles.title}>Maryam</Text>
              <Text style={styles.subtitle}>12 lessons</Text>
            </View>
          </ImageBackground>
        </View>

        <View style={styles.stickyContainer}>
          {showStickyTitle && (
            <View style={styles.stickyHeaderRow}>
              <TouchableOpacity onPress={() => router.back()}>
                <Ionicons name="arrow-back-outline" size={30} color="#000" />
              </TouchableOpacity>
              <Text style={styles.stickyText}>Maryam</Text>
            </View>
          )}
        </View>

        {/* Test Button - Remove this in production */}

        {lessons.map((lesson) => (
          <View key={lesson.id} style={styles.lessonItem}>
            <View style={styles.lessonContent}>
              <CircleIcon
                isLocked={!lesson.unlocked}
                imageSource={lesson.imageSource}
              />
              <View style={styles.lessonText}>
                <Text
                  style={[
                    styles.lessonTitle,
                    !lesson.unlocked && styles.lessonTitleDisabled,
                  ]}
                >
                  {lesson.title}
                </Text>
              </View>
            </View>
            {lesson.unlocked && !lesson.completed && (
              <TouchableOpacity
                style={styles.startButton}
                onPress={() => {
                  console.log("Starting lesson:", lesson.id, lesson.title);
                  handleLessonPress(lesson.id);
                }}
              >
                <Text style={styles.startButtonText}>Continue</Text>
              </TouchableOpacity>
            )}
            {lesson.completed && (
              <View style={styles.completedBadge}>
                <Ionicons name="checkmark-circle" size={24} color="#53C695" />
                <Text style={styles.completedText}>Completed</Text>
              </View>
            )}
          </View>
        ))}
      </ScrollView>

      <Modal
        visible={visible}
        transparent
        animationType="slide"
        onRequestClose={() => setVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setVisible(false)}
            >
              <Ionicons name="close" size={28} color="#666" />
            </TouchableOpacity>

            <View style={styles.imageContainer}>
              <Image
                source={
                  lessons.find((l) => l.id === selectedLessonId)?.imageSource ||
                  require("@/assets/images/maryamcard.jpg")
                }
                style={styles.image}
              />
            </View>

            <Text style={styles.modalTitle}>
              {lessons.find((l) => l.id === selectedLessonId)?.title}
            </Text>

            <TouchableOpacity style={styles.chapterButton}>
              <Text style={styles.chapterText}>Maryam →</Text>
            </TouchableOpacity>

            <Text style={styles.statsHeader}>Lesson Stats</Text>

            <View style={styles.statsRow}>
              <Ionicons name="sparkles-outline" size={22} color="#53C695" />
              <Text style={styles.statsLabel}>New Quran Words</Text>
              <Text style={styles.statsValue}>7</Text>
            </View>

            <View style={styles.statsRow}>
              <Ionicons name="sync-outline" size={22} color="#E67E22" />
              <Text style={styles.statsLabel}>Occurring in Quran</Text>
              <Text style={styles.statsValue}>7166 times</Text>
            </View>

            <View style={styles.statsRow}>
              <Ionicons name="stats-chart-outline" size={22} color="#3498DB" />
              <Text style={styles.statsLabel}>You will understand</Text>
              <Text style={styles.statsValue}>9.25%</Text>
            </View>

            <TouchableOpacity
              style={styles.startLessonButton}
              onPress={handleStartLesson}
            >
              <Text style={styles.startLessonText}>Start Lesson</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default MaryamExtendScreen;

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
  stickyContainer: { backgroundColor: "#7DD7DF" },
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
  circleWrapper: {
    width: 90,
    height: 90,
    borderRadius: 45,
    overflow: "hidden",
    marginRight: 20,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#EDEDED",
  },
  circleImage: { width: "100%", height: "100%", resizeMode: "cover" },
  lockIcon: {
    position: "absolute",
    backgroundColor: "rgba(255,255,255,0.5)",
    borderRadius: 15,
    padding: 4,
  },
  lessonText: { flex: 1 },
  lessonTitle: { fontSize: 18, fontWeight: "600", color: "#333" },
  lessonTitleDisabled: { color: "#999" },
  startButton: {
    marginLeft: 120,
    backgroundColor: "#FF8C42",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginTop: 10,
  },
  startButtonText: { color: "#FFF", fontSize: 14, fontWeight: "600" },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    marginLeft: 120,
    marginTop: 10,
  },
  completedText: {
    color: "#53C695",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 5,
  },

  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "#fff",
    width: "100%",
    borderRadius: 30,
    padding: 20,
    alignItems: "center",
    paddingHorizontal: 30,
    paddingBottom: 50,
  },
  closeButton: { position: "absolute", top: 15, left: 15 },
  imageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: "hidden",
    marginBottom: 15,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  image: { width: "100%", height: "100%", resizeMode: "cover" },
  modalTitle: { fontSize: 18, fontWeight: "700", marginVertical: 10 },
  chapterButton: {
    backgroundColor: "#B8E9EA",
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 5,
  },
  chapterText: { fontSize: 16, fontWeight: "600", color: "#000" },
  statsHeader: {
    marginTop: 20,
    marginBottom: 10,
    fontSize: 16,
    color: "#B0775D",
    fontWeight: "700",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    paddingVertical: 8,
  },
  statsLabel: { fontSize: 15, color: "#333" },
  statsValue: { fontSize: 15, fontWeight: "700" },
  startLessonButton: {
    backgroundColor: "#F68A49",
    paddingVertical: 10,
    borderRadius: 30,
    width: "90%",
    alignItems: "center",
    marginTop: 15,
  },
  startLessonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
});
