import Footer from "@/app/(Allscreens)/footer";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ImageBackground,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

type BoxItemProps = {
  data: {
    id: number;
    title: string;
    subtitle?: string;
    backgroundColor: string;
  };
};

const BoxItem = ({ data }: BoxItemProps) => (
  <View style={[styles.box, { backgroundColor: data.backgroundColor }]}>
    <View style={styles.ellipse} />
    <Text style={styles.boxTitle}>{data.title}</Text>
    <Text style={styles.subtitle}>{data.subtitle ?? ""}</Text>
  </View>
);

export default function LessonsScreen() {
  const [activeTab, setActiveTab] = useState("Vocabulary");
  const [visible, setVisible] = useState(false);
  const router = useRouter();

  const basicsData = [
    { id: 1, name: "Alphabet", image: require("@/assets/images/basic1.jpg") },
  ];

  const chaptersData = [
    { id: 1, name: "Maryam", image: require("@/assets/images/ch1.jpg"), locked: false },
    { id: 2, name: "Ibrahim", image: require("@/assets/images/ch2.jpg"), locked: true },
    { id: 3, name: "Adam", image: require("@/assets/images/ch3.jpg"), locked: true },
    { id: 4, name: "Salah", image: require("@/assets/images/ch4.jpg"), locked: true },
    { id: 5, name: "The 3 Quls", image: require("@/assets/images/ch5.jpg"), locked: true },
    { id: 6, name: "Short Surahs", image: require("@/assets/images/ch6.jpg"), locked: true },
    { id: 7, name: "Duas", image: require("@/assets/images/ch7.jpg"), locked: true },
    { id: 8, name: "Ayat-ul Kursi", image: require("@/assets/images/ch8.jpg"), locked: true },
    { id: 9, name: "Ayyub", image: require("@/assets/images/ch9.jpg"), locked: true },
    { id: 10, name: "Yunus", image: require("@/assets/images/ch10.jpg"), locked: true },
    { id: 11, name: "Nuh", image: require("@/assets/images/ch11.jpg"), locked: true },
    { id: 12, name: "Hud", image: require("@/assets/images/ch12.jpg"), locked: true },
    { id: 13, name: "Salih", image: require("@/assets/images/ch13.jpg"), locked: true },
    { id: 14, name: "Shuayb", image: require("@/assets/images/ch14.jpg"), locked: true },
    { id: 15, name: "Musa", image: require("@/assets/images/ch15.jpg"), locked: true },
  ];

  const boxData = [
    { id: 1, title: "Intro", subtitle: "2 mins", backgroundColor: "#AC6C8E" },
    { id: 2, title: "Words", subtitle: "1 mins", backgroundColor: "#446380" },
    { id: 3, title: "Words", subtitle: "2 mins", backgroundColor: "#ECB157" },
    { id: 4, title: "Words", subtitle: "2 mins", backgroundColor: "#289FA7" },
    { id: 5, title: "Words", subtitle: "2 mins", backgroundColor: "#4B3E76" },
    { id: 6, title: "Exercise", subtitle: "2 mins", backgroundColor: "#A3CDCB" },
    { id: 7, title: "Pronouns", subtitle: "2 mins", backgroundColor: "#289FA7" },
    { id: 8, title: "Past Tense", subtitle: "2 mins", backgroundColor: "#446380" },
    { id: 9, title: "Past Tense", subtitle: "2 mins", backgroundColor: "#ECB157" },
    { id: 10, title: "Exercise", subtitle: "2 mins", backgroundColor: "#289FA7" },
    { id: 11, title: "Exercise", subtitle: "2 mins", backgroundColor: "#4B3E76" },
    { id: 12, title: "Exercise", subtitle: "2 mins", backgroundColor: "#ECB157" },
    { id: 13, title: "Past Tense", subtitle: "2 mins", backgroundColor: "#289FA7" },
    { id: 14, title: "Exercise", subtitle: "2 mins", backgroundColor: "#AC6C8E" },
  ];

  return (
    <View style={styles.container}>
      
      <View style={styles.header}>
        <Text style={styles.title}>Lessons</Text>
        <View style={styles.progressContainer}>
          <Ionicons name="flash-outline" size={20} color="#FFFFFF" />
          <Text style={styles.progressText}>0</Text>
        </View>
      </View>

    
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "Vocabulary" && styles.activeTab]}
          onPress={() => setActiveTab("Vocabulary")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "Vocabulary" && styles.activeTabText,
            ]}
          >
            Vocabulary
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "Grammar" && styles.activeTab]}
          onPress={() => setActiveTab("Grammar")}
        >
          <Text
            style={[styles.tabText, activeTab === "Grammar" && styles.activeTabText]}
          >
            Grammar
          </Text>
        </TouchableOpacity>
      </View>


      {activeTab === "Vocabulary" ? (
        <>
         
          <TouchableOpacity style={styles.continueCard} onPress={() => setVisible(true)}>
            <View style={styles.circleIcon}>
              <Image
                source={require("@/assets/images/maryamcard.jpg")}
                style={{ width: "100%", height: "100%", resizeMode: "cover" }}
              />
            </View>
            <View style={{ flex: 1 }}>
              <View style={{ flexDirection: "row" }}>
                <Text style={styles.continueLabel}>Continue:</Text>
                <Text style={styles.continueText}>Maryam</Text>
              </View>
              <Text style={styles.lessonName}>2. The Birth of Maryam</Text>
            </View>
            <Ionicons name="arrow-forward" size={24} color="#000" />
          </TouchableOpacity>

         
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
                    source={require("@/assets/images/maryamcard.jpg")}
                    style={styles.image}
                  />
                </View>

                <Text style={styles.modalTitle}>1. The Daughter of Imran</Text>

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
                  style={styles.startButton}
                  onPress={() => {
                    setVisible(false);
                    router.push("/(Allscreens)/Maryam_Extend");
                  }}
                >
                  <Text style={styles.startButtonText}>Start Lesson</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>

     
          <ScrollView contentContainerStyle={styles.scrollContent}>
            <Text style={styles.sectionTitle}>Basics</Text>
            {basicsData.map((basic) => (
              <TouchableOpacity
                key={basic.id}
                onPress={() => router.push("/alphabet")}
              >
                <ImageBackground
                  source={basic.image}
                  style={[styles.card]}
                  imageStyle={{ borderRadius: 12 }}
                  resizeMode="cover"
                >
                  <Text style={styles.cardText}>{basic.name}</Text>
                </ImageBackground>
              </TouchableOpacity>
            ))}

            <Text style={styles.sectionTitle}>Chapters</Text>
            {chaptersData.map((chapter) => (
              <TouchableOpacity
                key={chapter.id}
                disabled={chapter.locked}
                onPress={() => {
                  if (chapter.id === 1 && !chapter.locked) {
                    router.push("/(Allscreens)/Maryam_Extend");
                  }
                }}
              >
                <ImageBackground
                  source={chapter.image}
                  style={[styles.card, { justifyContent: "center", alignItems: "center" }]}
                >
                  <Text style={styles.cardText}>{chapter.name}</Text>
                  {chapter.locked && (
                    <Ionicons
                      name="lock-closed"
                      size={18}
                      color="#fff"
                      style={{ position: "absolute", right: 35, bottom: 35 }}
                    />
                  )}
                </ImageBackground>
              </TouchableOpacity>
            ))}

            <ImageBackground
              source={require("@/assets/images/last.jpg")}
              style={[styles.card, { justifyContent: "center", alignItems: "center", marginTop: 50 }]}
            >
              <View style={{ alignItems: "center", justifyContent: "center" }}>
                <Text style={styles.lastText}>Quran Translation</Text>
                <Text style={styles.lastnum}>0/2465 Verses</Text>
              </View>
              <Ionicons name="arrow-forward" size={24} color="#000" style={{ left: 60 }} />
            </ImageBackground>
          </ScrollView>
        </>
      ) : (
     
        <ScrollView>
          <View style={styles.container1}>
            <View style={styles.rowCenter}>
              <BoxItem data={boxData[0]} />
            </View>
            {boxData.slice(1, boxData.length - 1).map((box, index) => {
              if (index % 2 === 0) {
                return (
                  <View key={box.id} style={styles.rowBetween}>
                    <BoxItem data={box} />
                    <BoxItem data={boxData[index + 2]} />
                  </View>
                );
              }
              return null;
            })}
            <View style={styles.rowCenter}>
              <BoxItem data={boxData[boxData.length - 1]} />
            </View>
            <ImageBackground
              source={require("@/assets/images/lastuncle.jpg")}
              style={styles.unclebox}
              resizeMode="cover"
            >
              <Text style={styles.uncletext1}>Continue learning</Text>
              <Text style={styles.uncletext2}>in our live class</Text>
              <Text style={styles.uncletext3}>with Im. Adam Jamal</Text>
            </ImageBackground>
          </View>
        </ScrollView>
      )}

      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  scrollContent: { paddingBottom: 100 },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
    alignItems: "center",
  },
  title: { fontSize: 26, fontWeight: "700" },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#828282",
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginRight: 5,
  },
  progressText: { marginLeft: 5, fontWeight: "600", color: "#FFFFFF" },
  tabs: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#F2EDE7",
  },
  tab: { flex: 1, alignItems: "center", paddingVertical: 15 },
  tabText: { fontSize: 16, fontWeight: "600", color: "#555" },
  activeTab: { backgroundColor: "#fff", borderRadius: 5 },
  activeTabText: { color: "#F68A49" },
  continueCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#7DD7E0",
    margin: 16,
    borderRadius: 50,
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  circleIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
    overflow: "hidden",
  },
  continueLabel: { fontSize: 18, color: "#507683" },
  continueText: { fontSize: 18, fontWeight: "700", left: 5 },
  lessonName: { fontSize: 18, color: "#333", fontWeight: "700" },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginHorizontal: 16, marginVertical: 8 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 18,
    height: 100,
    overflow: "hidden",
    justifyContent: "center",
  },
  cardText: { fontSize: 18, fontWeight: "600", color: "#fff", bottom: 10 },
  lastText: { fontSize: 18, fontWeight: "700" },
  lastnum: { color: "red", top: 5 },
  modalContainer: { flex: 1, backgroundColor: "rgba(0,0,0,0.5)", justifyContent: "flex-end" },
  modalContent: {
    backgroundColor: "#fff",
    width: "100%",
    borderRadius: 30,
    padding: 20,
    paddingBottom: 50,
    alignItems: "center",
    paddingHorizontal: 30,
  },
  closeButton: { position: "absolute", top: 15, left: 15 },
  imageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: "hidden",
    marginBottom: 15,
    marginTop: 10,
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
  startButton: {
    backgroundColor: "#F68A49",
    paddingVertical: 10,
    borderRadius: 30,
    width: "90%",
    alignItems: "center",
    marginTop: 15,
  },
  startButtonText: { color: "#fff", fontWeight: "700", fontSize: 16 },
  container1: { paddingHorizontal: 20 },
  rowCenter: { flexDirection: "row", justifyContent: "center", marginVertical: 10 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", marginVertical: 10 },
  box: {
    width: 150,
    height: 100,
    borderRadius: 27,
    paddingHorizontal: 20,
    justifyContent: "center",
  },
  ellipse: {
    position: "absolute",
    top: 0,
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: "#F48B4A",
    borderWidth: 4,
    borderColor: "#FFFFFF",
  },
  boxTitle: { fontWeight: "600", fontSize: 16, lineHeight: 30, color: "#FFFFFF" },
  subtitle: { fontWeight: "500", fontSize: 12, color: "#FFFFFF" },
  unclebox: { marginTop: 20, height: 177, marginBottom: 100, borderRadius: 10, overflow: "hidden", padding: 20 },

  uncletext1: { color: "#FFF", fontSize: 18, fontWeight: "700" },
  uncletext2: { color: "#FFF", fontSize: 16, top: 10 },
  uncletext3: { color: "#FFF", fontSize: 16, fontWeight: "600", top: 70 },

});
