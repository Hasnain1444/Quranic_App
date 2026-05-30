import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  ImageBackground,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const MaryamHonorScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const lessonId = params.lessonId ? parseInt(params.lessonId as string) : 1;
  console.log("Testpic: Received lessonId:", lessonId);
  const progress = 0.2; // 20% progress

  return (
    <SafeAreaView style={styles.container}>
      {/* Top bar */}
      <View style={styles.topBar}>
        <Ionicons
          name="close"
          size={24}
          color="#444"
          onPress={() => router.back()}
        />

        <View style={styles.progressContainer}>
          <View style={[styles.progressFill, { flex: progress }]} />
          <View style={[styles.progressEmpty, { flex: 1 - progress }]} />
        </View>
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.text}>
          The woman with the highest honor mentioned in the Qur’an is{" "}
          <Text style={styles.bold}>Maryam</Text>, the mother of Prophet Isa.
        </Text>
      </View>

      <ImageBackground
        source={require("@/assets/images/Testpic.jpg")}
        style={styles.illustration}
        resizeMode="cover"
      >
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            console.log(
              "Testpic: Continue clicked, going to Test with lessonId:",
              lessonId
            );
            router.push({
              pathname: "/(Allscreens)/Test",
              params: { lessonId: lessonId.toString() },
            } as any);
          }}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default MaryamHonorScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 10,
  },
  progressContainer: {
    flex: 1,
    height: 6,
    flexDirection: "row",
    borderRadius: 3,
    overflow: "hidden",
    backgroundColor: "#E0E0E0",
    marginLeft: 10,
  },
  progressFill: {
    backgroundColor: "#4A90E2",
  },
  progressEmpty: {
    backgroundColor: "transparent",
  },
  textContainer: {
    paddingHorizontal: 24,
    marginTop: 20,
  },
  text: {
    fontSize: 18,
    color: "#333",
    lineHeight: 26,
    textAlign: "center",
  },
  bold: {
    fontWeight: "bold",
  },
  illustration: {
    flex: 1,
    justifyContent: "flex-end",
  },
  button: {
    backgroundColor: "#FF8C42",
    marginHorizontal: 24,
    marginBottom: 30,
    borderRadius: 25,
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "600",
  },
});
