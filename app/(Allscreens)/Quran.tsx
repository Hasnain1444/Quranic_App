import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Footer from "./footer";

export default function QuranScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Surahs");
  const surahs = [
    {
      id: 1,
      name: "Al-Fatihah",
      meaning: "The Opening",
      juz: 1,
      image: require("@/assets/images/opening.jpg"),
    },
    {
      id: 2,
      name: "Al-‘Imran",
      meaning: "Amran Family",
      juz: 1,
      image: require("@/assets/images/amranfamily.jpg"),
    },
    {
      id: 3,
      name: "Al-Baqarah",
      meaning: "The Cow",
      juz: 2,
      image: require("@/assets/images/cow.jpg"),
    },
    {
      id: 4,
      name: "An-Nisa",
      meaning: "The Women",
      juz: 3,
      image: require("@/assets/images/women.jpg"),
    },
    {
      id: 5,
      name: "Al-Ma'idah",
      meaning: "The Food",
      juz: 6,
      image: require("@/assets/images/black.jpg"),
    },
    {
      id: 6,
      name: "Al-An'am",
      meaning: "The Cattle",
      juz: 7,
      image: require("@/assets/images/cowww.jpg"),
    },
    {
      id: 7,
      name: "Al-A'raf",
      meaning: "The Elevated Place",
      juz: 8,
      image: require("@/assets/images/mountain.jpg"),
    },
    {
      id: 8,
      name: "Al-Anfal",
      meaning: "Voluntary Gifts",
      juz: 9,
      image: require("@/assets/images/black.jpg"),
    },
    {
      id: 9,
      name: "At-Taubah",
      meaning: "The Repentance",
      juz: 10,
      image: require("@/assets/images/book.jpg"),
    },
    {
      id: 10,
      name: "Yunus",
      meaning: "Jonah",
      juz: 11,
      image: require("@/assets/images/black.jpg"),
    },
    {
      id: 11,
      name: "Hud",
      meaning: "Hud",
      juz: 11,
      image: require("@/assets/images/black.jpg"),
    },
    {
      id: 12,
      name: "Yusuf",
      meaning: "Joseph",
      juz: 12,
      image: require("@/assets/images/sunmountain.jpg"),
    },
    {
      id: 13,
      name: "Ar-Ra'd",
      meaning: "The Thunder",
      juz: 13,
      image: require("@/assets/images/black.jpg"),
    },
    {
      id: 14,
      name: "Ibrahim",
      meaning: "Abraham",
      juz: 13,
      image: require("@/assets/images/mountain.jpg"),
    },
    {
      id: 15,
      name: "Al-Hijr",
      meaning: "The Rock",
      juz: 14,
      image: require("@/assets/images/mountain.jpg"),
    },
    {
      id: 16,
      name: "An-Nahl",
      meaning: "The Bee",
      juz: 14,
      image: require("@/assets/images/shahad.jpg"),
    },
    {
      id: 17,
      name: "Bani Isra'il",
      meaning: "The Israelites",
      juz: 15,
      image: require("@/assets/images/blue.jpg"),
    },
    {
      id: 18,
      name: "Al-Kahf",
      meaning: "The Cave",
      juz: 15,
      image: require("@/assets/images/skymountain.jpg"),
    },
    {
      id: 19,
      name: "Maryam",
      meaning: "Mary",
      juz: 16,
      image: require("@/assets/images/black.jpg"),
    },
    {
      id: 20,
      name: "Ta Ha",
      meaning: "Ta Ha",
      juz: 16,
      image: require("@/assets/images/sunmountain.jpg"),
    },
    {
      id: 21,
      name: "Al-Anbiya'",
      meaning: "The Prophets",
      juz: 17,
      image: require("@/assets/images/mountain.jpg"),
    },
    {
      id: 22,
      name: "Al-Hajj",
      meaning: "The Pilgrimage",
      juz: 17,
      image: require("@/assets/images/makkah.jpg"),
    },
    {
      id: 23,
      name: "Al-Mu'minun",
      meaning: "The Believers",
      juz: 18,
      image: require("@/assets/images/duva.jpg"),
    },
    {
      id: 24,
      name: "An-Nur",
      meaning: "The Light",
      juz: 18,
      image: require("@/assets/images/sunmountain.jpg"),
    },
    {
      id: 25,
      name: "Al-Furqan",
      meaning: "The Discrimination",
      juz: 18,
      image: require("@/assets/images/book.jpg"),
    },
    {
      id: 26,
      name: "Ash-Shu'ara'",
      meaning: "The Poets",
      juz: 19,
      image: require("@/assets/images/black.jpg"),
    },
    {
      id: 27,
      name: "An-Naml",
      meaning: "The Ant",
      juz: 19,
      image: require("@/assets/images/ant.jpg"),
    },
    {
      id: 28,
      name: "Al-Qasas",
      meaning: "The Narrative",
      juz: 20,
      image: require("@/assets/images/book.jpg"),
    },
    {
      id: 29,
      name: "Al-'Ankabut",
      meaning: "The Spider",
      juz: 20,
      image: require("@/assets/images/jal.jpg"),
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
        stickyHeaderIndices={[2]}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Quran</Text>
          <Text style={styles.headerSubtitle}>
            This week <Text style={styles.greenText}>0 min</Text>
          </Text>
        </View>

        <View style={styles.readingCard}>
          <View style={styles.profile}>
            <View style={styles.liveIndicator}>
              <Text style={styles.liveText}>LIVE</Text>
            </View>
          </View>
          <View style={styles.boxtext}>
            <Text style={styles.readingTitle}>Reading room</Text>
            <Text style={styles.readingSurah}>At-Taubah</Text>
            <TouchableOpacity style={styles.joinButton}>
              <Text style={styles.joinButtonText}>Join room</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View>
          <View style={styles.tabRow}>
            <TouchableOpacity
              style={[
                styles.tabItem,
                activeTab === "Surahs" && styles.activeTab,
              ]}
              onPress={() => setActiveTab("Surahs")}
            >
              <Text
                style={
                  activeTab === "Surahs"
                    ? styles.activeTabText
                    : styles.inactiveTabText
                }
              >
                Surahs
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.tabItem,
                activeTab === "Rooms" && styles.activeTab,
              ]}
              onPress={() => setActiveTab("Rooms")}
            >
              <Text
                style={
                  activeTab === "Rooms"
                    ? styles.activeTabText
                    : styles.inactiveTabText
                }
              >
                Rooms
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {activeTab === "Surahs" ? (
          <View>
            <View style={{ flexDirection: "row" }}>
              <Text style={styles.sectionTitle}>All Surahs</Text>
              <Text style={styles.sectionSubtitle}>First to last</Text>
            </View>
            {surahs.map((s, index) => (
              <TouchableOpacity
                key={s.id}
                style={styles.surahContainer}
                onPress={() =>
                  router.push({
                    pathname: "/(Allscreens)/SurahDetail",
                    params: { surahId: s.id.toString() },
                  })
                }
              >
                {(index === 0 || s.juz !== surahs[index - 1]?.juz) && (
                  <Text style={styles.juzTitle}>Juz' {s.juz}</Text>
                )}
                <View style={styles.surahCard}>
                  <ImageBackground source={s.image} style={styles.surahImage}>
                    <View style={styles.surabox}>
                      <Text style={styles.surahNumber}>
                        {String(s.id).padStart(2, "0")}
                      </Text>
                      <View style={styles.surahInfo}>
                        <Text style={styles.surahName}>{s.name}</Text>
                        <Text style={styles.surahMeaning}>{s.meaning}</Text>
                      </View>
                    </View>
                  </ImageBackground>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          <View>
            <View style={styles.roomhead}>
              <Text style={styles.sectionroomTitle}>Reading rooms</Text>
              <TouchableOpacity style={styles.newButton}>
                <Text style={styles.newButtonText}>+ New room</Text>
              </TouchableOpacity>
            </View>
            <ImageBackground
              style={styles.roombox}
              source={require("@/assets/images/cow.jpg")}
            >
              <View style={styles.surabox}>
                <Text style={styles.surahNumber}>02</Text>
                <View style={styles.surahInfo}>
                  <Text style={styles.surahName}>Al-Baqarah</Text>
                  <Text style={styles.surahMeaning}>The Cow</Text>
                </View>
              </View>
            </ImageBackground>
          </View>
        )}
      </ScrollView>

      <Footer />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  headerTitle: { fontSize: 25, fontWeight: "bold", marginBottom: 10 },
  headerSubtitle: { fontSize: 14, color: "gray", fontWeight: "bold" },
  greenText: { color: "#6EB4B6", fontWeight: "bold" },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 20 },
  readingCard: {
    backgroundColor: "#FFF4E6",
    padding: 16,
    borderRadius: 16,
    marginBottom: 16,
    position: "relative",
    flex: 1,
    flexDirection: "row",
  },
  liveIndicator: {
    position: "absolute",
    bottom: -10,
    backgroundColor: "orange",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  liveText: { color: "#fff", fontSize: 10, fontWeight: "600" },
  readingTitle: { fontSize: 15 },
  readingSurah: { fontSize: 18, fontWeight: "600", marginTop: 4 },
  joinButton: {
    backgroundColor: "orange",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 10,
    alignSelf: "flex-start",
  },
  joinButtonText: { color: "#fff", fontWeight: "600" },
  tabRow: {
    flexDirection: "row",
    marginBottom: 20,
    backgroundColor: "#F2EDE7",
    padding: 10,
  },
  tabItem: {
    flex: 1,
    paddingVertical: 8,
    borderBottomWidth: 2,
    borderColor: "#eee",
  },
  activeTab: { backgroundColor: "#FEFEFE", width: 177, height: 45 },
  activeTabText: {
    textAlign: "center",
    color: "#F68A48",
    fontWeight: "600",
  },
  inactiveTabText: {
    textAlign: "center",
    color: "#666666",
    fontWeight: "600",
  },
  sectionTitle: { fontSize: 16, fontWeight: "600", marginBottom: 8 },
  sectionSubtitle: { color: "#6EB4B6", fontWeight: "400" },
  surahContainer: { marginBottom: 12 },
  juzTitle: {
    fontWeight: "bold",
    color: "#020000",
    marginBottom: 6,
    fontSize: 18,
  },
  surahCard: {
    height: 103,
    overflow: "hidden",
    marginLeft: 10,
  },
  surahImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
    justifyContent: "center",
    alignItems: "center",
  },
  surahInfo: { flex: 1 },
  surahName: { fontWeight: "bold", fontSize: 16, color: "#FEFFFF" },
  surahMeaning: { color: "#C7C7C7" },
  surahNumber: {
    paddingHorizontal: 12,
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 16,
  },
  boxtext: {
    paddingLeft: 40,
  },
  profile: {
    width: 84,
    height: 80,
    borderColor: "#F68A48",
    borderWidth: 3,
    marginTop: 10,
    borderRadius: 15,
    alignItems: "center",
  },
  surabox: {
    flexDirection: "row",
  },
  roomhead: {
    flexDirection: "row",
    marginTop: 20,
    justifyContent: "space-between",
  },
  newButton: {
    backgroundColor: "#FEFEFE",
    paddingHorizontal: 25,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#F68A48",
  },
  newButtonText: {
    color: "#F68A48",
    fontWeight: "600",
  },
  sectionroomTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 10,
  },
  roombox: {
    marginTop: 25,
    height: 180,
    borderRadius: 10,
    paddingTop: 30,
    overflow: "hidden",
  },
});
