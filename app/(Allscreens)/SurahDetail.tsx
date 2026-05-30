import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { surahData } from "../../data/surahData";

export default function SurahDetail() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const surahId = params.surahId ? parseInt(String(params.surahId), 10) : 1;

  const surah = surahData[surahId as keyof typeof surahData];

  if (!surah) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>Surah not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>
            {surahId}. {surah.name}
          </Text>
          <Text style={styles.headerSubtitle}>{surah.meaning}</Text>
        </View>
        <TouchableOpacity>
          <Ionicons name="search-outline" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {surah.verses.map((verse: { number: number; words: { arabic: string; english: string }[]; urdu: string }) => (
          <View key={verse.number} style={styles.verseContainer}>
            <View style={styles.verseNumberBadge}>
              <Text style={styles.verseNumberText}>{verse.number}</Text>
            </View>

            <View style={styles.arabicSection}>
              {verse.words.map((word, index) => (
                <View key={index} style={styles.wordContainer}>
                  <Text style={styles.arabicWord}>{word.arabic}</Text>
                  <View style={styles.wordUnderline} />
                  <Text style={styles.transliterationText}>{word.english}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity style={styles.playButton}>
              <Ionicons name="play-circle-outline" size={28} color="#888" />
            </TouchableOpacity>

            <Text style={styles.urduTranslation}>{verse.urdu}</Text>
          </View>
        ))}

        {surah.nextSurah && (
          <View style={styles.nextSurahCard}>
            <Text style={styles.nextSurahLabel}>Next surah</Text>
            <View style={styles.nextSurahContent}>
              <Text style={styles.nextSurahNumber}>{surah.nextSurah.id}</Text>
              <View style={styles.nextSurahInfo}>
                <Text style={styles.nextSurahName}>{surah.nextSurah.name}</Text>
                <Text style={styles.nextSurahMeaning}>
                  {surah.nextSurah.meaning}
                </Text>
              </View>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  headerCenter: {
    flex: 1,
    alignItems: "center",
    marginHorizontal: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  scrollView: {
    flex: 1,
  },
  verseContainer: {
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderBottomWidth: 1,
    borderBottomColor: "#f5f5f5",
  },
  verseNumberBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#f5f5f5",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  verseNumberText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
  },
  arabicSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: 12,
    gap: 8,
  },
  wordContainer: {
    alignItems: "center",
    marginHorizontal: 4,
    marginVertical: 8,
  },
  arabicWord: {
    fontSize: 28,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  wordUnderline: {
    width: "100%",
    height: 2,
    backgroundColor: "#FFA500",
    marginBottom: 4,
  },
  transliterationText: {
    fontSize: 11,
    color: "#888",
    textAlign: "center",
  },
  playButton: {
    alignSelf: "center",
    marginVertical: 12,
  },
  urduTranslation: {
    fontSize: 14,
    color: "#666",
    lineHeight: 22,
    textAlign: "center",
    marginTop: 8,
  },
  nextSurahCard: {
    margin: 20,
    padding: 16,
    backgroundColor: "#2C2C2C",
    borderRadius: 12,
    marginBottom: 40,
  },
  nextSurahLabel: {
    fontSize: 12,
    color: "#999",
    marginBottom: 8,
  },
  nextSurahContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  nextSurahNumber: {
    fontSize: 18,
    fontWeight: "600",
    color: "#fff",
    marginRight: 12,
  },
  nextSurahInfo: {
    flex: 1,
  },
  nextSurahName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#fff",
  },
  nextSurahMeaning: {
    fontSize: 12,
    color: "#999",
    marginTop: 2,
  },
});
