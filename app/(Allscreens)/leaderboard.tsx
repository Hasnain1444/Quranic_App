import { AntDesign, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  Image,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Footer from "./footer";

const LeaderboardsScreen = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <View style={styles.container}>

      <View style={styles.header}>
        <Text style={styles.headerText}>Leaderboards</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowModal(true)}
        >
          <Ionicons name="add" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.groupCard}
        onPress={() => router.push("/(Allscreens)/leaderboardextend")}
      >
        <View style={styles.avatarCircle}>
          <Image
            source={require("@/assets/images/leaderQuran.jpg")}
            style={{ width: "100%", height: "100%" }}
          />
        </View>
        <View style={styles.groupText}>
          <Text style={styles.groupName}>Quranic</Text>
          <View style={styles.groupDetailsRow}>
            <Text style={styles.groupDetails}>All members</Text>
            <Text style={styles.star}>★</Text>
          </View>
        </View>
      </TouchableOpacity>

     
      <TouchableOpacity
        style={styles.groupCard}
        onPress={() => setShowModal(true)}
      >
        <View style={styles.avatarCircle}>
          <AntDesign name="plus" size={25} color="#AB9082" />
        </View>
        <View style={styles.groupText}>
          <Text style={styles.groupName}>Create your group</Text>
        </View>
      </TouchableOpacity>

      <Modal
        visible={showModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setShowModal(false)}
            >
              <Ionicons name="close" size={24} color="#000" />
            </TouchableOpacity>

            <Text style={styles.modalTitle}>Create New</Text>

            <Text style={styles.label}>Leaderboard Name</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. Jakarta Sisters"
              placeholderTextColor="#aaa"
            />

            <Text style={[styles.label, { marginTop: 20 }]}>Your Name</Text>
            <TextInput
              style={[styles.input, { borderColor: "#F48B49" }]}
              value="Hasnain Baloch"
            />

            <TouchableOpacity style={styles.createButton}>
              <Text style={styles.createButtonText}>Create</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      
      <Footer />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 20,
    paddingHorizontal: 20,
  },

  headerText: {
    fontSize: 22,
    fontWeight: "500",
    fontFamily: "serif",
    color: "#000",
  },

  addButton: {
    backgroundColor: "#F48B49",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },

  groupCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FEF5EE",
    borderRadius: 22,
    marginHorizontal: 25,
    marginVertical: 15,
    padding: 15,
    elevation: 2,
  },

  avatarCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 20,
    overflow: "hidden",
    backgroundColor: "#F2EDE7",
  },

  groupText: { flex: 1, color: "#020000" },
  groupName: {
    fontSize: 16,
    fontWeight: "500",
    fontFamily: "serif",
    color: "#020000",
  },
  groupDetailsRow: { flexDirection: "row", alignItems: "center" },
  groupDetails: {
    fontSize: 14,
    fontFamily: "Inter",
    color: "#85817E",
  },
  star: { color: "#EEAE4C", fontSize: 25, marginBottom: 10 },


  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContainer: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    paddingHorizontal: 25,
    paddingTop: 20,
    paddingBottom: 40,
  },
  closeButton: {
    backgroundColor: "#F5EFEA",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginVertical: 10,
  },
  label: {
    fontSize: 14,
    color: "#666",
    marginTop: 10,
  },
  input: {
    borderWidth: 1.3,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginTop: 5,
    fontSize: 14,
    color: "#000",
  },
  createButton: {
    backgroundColor: "#F48B49",
    borderRadius: 25,
    marginTop: 30,
    paddingVertical: 12,
    alignItems: "center",
  },
  createButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});

export default LeaderboardsScreen;
