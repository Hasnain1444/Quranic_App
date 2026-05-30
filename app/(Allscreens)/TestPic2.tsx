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
  console.log("TestPic2: Received lessonId:", lessonId);
  const progress = 0.6; // 60% progress (3 questions done, 2 more to go)

  const handleContinue = async () => {
    console.log("TestPic2: Continue clicked, lessonId:", lessonId);
    // Go to Test2 for questions 4 and 5
    router.push({
      pathname: "/(Allscreens)/Test2",
      params: { lessonId: lessonId.toString() },
    } as any);
  };

  return (
    <SafeAreaView style={styles.container}>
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
          Maryam was among the truest believers and worshippers of God.
        </Text>
      </View>

      <ImageBackground
        source={require("@/assets/images/option.jpg")}
        style={styles.illustration}
        resizeMode="cover"
      >
        <TouchableOpacity style={styles.button} onPress={handleContinue}>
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
