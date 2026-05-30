import { Entypo, FontAwesome5, Ionicons } from "@expo/vector-icons";
import { router, usePathname } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

function Footer() {
  const pathname = usePathname();
  return (
    
    <View style={styles.bottomNav}>
      <TouchableOpacity style={styles.navItem} onPress={() => router.push("/home")}>
         
         <Entypo name="home" size={28} color={pathname === "/home" ? "#F68A48" : "#A78F81"} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => router.push("/practice")}>
        <Ionicons name="extension-puzzle" size={28}  color={pathname === "/practice" ? "#F68A48" : "#A78F81"}/>
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => router.push("/Quran")}>
        <FontAwesome5 name="book-open" size={24} color={pathname === "/Quran" ? "#F68A48" : "#A78F81"} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => router.push("/leaderboard")}>
        <Ionicons name="people" size={28} color={pathname === "/leaderboard" ? "#F68A48" : "#A78F81"} />
      </TouchableOpacity>

      <TouchableOpacity style={styles.navItem} onPress={() => router.push("/setting")}>
        <Ionicons name="settings" size={28} color={pathname === "/setting" ? "#F68A48" : "#A78F81"} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomNav: {
  position: "absolute",
   bottom: 10,
   left: 16,
   right: 16, 
  flexDirection: "row",
  justifyContent: "space-around", 
  alignItems: "center", 
  backgroundColor: "#fff", 
  borderRadius: 40, 
  paddingVertical: 12, 
  shadowColor: "#000", 
  shadowOpacity: 0.1, 
  shadowOffset: { width: 0, height: 2 }, 
  elevation: 5,

  },

  navItem: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  activeNav: {
    backgroundColor: "#F58B48",
    padding: 10,
    borderRadius: 20,
  },
});

export default Footer;
