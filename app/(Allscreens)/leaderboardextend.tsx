import { Entypo, Ionicons, } from "@expo/vector-icons";
import { router, } from "expo-router";
import React from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

const QuranicLeaderboardScreen = () => {
  const [headerHeight, setHeaderHeight] = React.useState(0);
  const [activeTab, setActiveTab] = React.useState("Streak");
  const [showStickyTitle, setShowStickyTitle] = React.useState(false);


  const leaderboardData = [
    { rank: 1, name: "Hafez Kasiemkhan", score: 172, streak: 2, accuracy: "78%" },
    { rank: 2, name: "Uumi Osman", score: 172, streak: 2, accuracy: "11%" },
    { rank: 3, name: "Bartek Romanski", score: 171, streak: 1, accuracy: "42%" },
    { rank: 4, name: "Hamida", score: 171, streak: 2, accuracy: "78%" },
    { rank: 5, name: "Yasmin M", score: 171, streak: 2, accuracy: "78%" },
    { rank: 6, name: "Wan", score: 171, streak: 2, accuracy: "38%" },
    { rank: 7, name: "Fatou Barry", score: 171, streak: 1, accuracy: "11%" },
    { rank: 8, name: "Andika Agung", score: 171, streak: 2, accuracy: "91%" },
    { rank: 9, name: "Nazneen", score: 171, streak: 1, accuracy: "65%" },
    { rank: 10, name: "Kadi", score: 171, streak: 0, accuracy: "74%" },
    { rank: 11, name: "Hasnain Baloch", score: 0, streak: 0, accuracy: "0%" },
  ];

  const lessonsData = [
    { rank: 1, name: "Muhammad...", score: 110, streak: 20137320, accuracy: "0%" },
    { rank: 2, name: "Nooreen", score: 171, streak: 1140, accuracy: "69%" },
    { rank: 3, name: "Mashripov Nabijion", score: 170, streak: 728, accuracy: "54%" },
    { rank: 4, name: "Fatema Rush", score: 170, streak: 369, accuracy: "60%" },
    { rank: 5, name: "Bobbie", score: 2, streak: 261, accuracy: "0%" },
    { rank: 6, name: "Asma", score: 80, streak: 259, accuracy: "99%" },
    { rank: 7, name: "rk", score: 170, streak: 256, accuracy: "65%" },
    { rank: 8, name: "James", score: 59, streak: 250, accuracy: "0%" },
    { rank: 9, name: "SS", score: 110, streak: 248, accuracy: "0%" },
    { rank: 10, name: "zeeshan", score: 171, streak: 244, accuracy: "50%" },
    { rank: 11, name: "Hasnain Baloch", score: 110, streak: 0, accuracy: "0%" },
  ];

  const getBackgroundColor = (rank: number) => {
    const colors = ["#FEDDAA", "#DEE6E8", "#E6D5CB"];
    return colors[rank - 1] || "#FFFFFF";
  };

 const getCircleColor = (rank: number, activeTab: string) => {
    const colors = ["#F5E6D1", "#E7ECEF", "#EDE0D7"];
    return colors[rank - 1] || (activeTab === "Streak" ? "#FBEFF3" : "#D8ECF3");
  };

  const getTextColor = (rank: number, tab: string) => {
    const colors = ["#EF8E38", "#98AAAC", "#BC9475"];
    return colors[rank - 1] || (tab === "Streak" ? "#E07CA2" : "#43ADB1");
  };

  const getLessonTextColor = (rank: number, tab: string) => {
    const colors = ["#81807E", "#81807E", "#81807E"];
    return colors[rank - 1] || (tab === "Streak" ? "#E07CA2" : "#43ADB1");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name="arrow-back-outline" size={30} style={{ top: 20 , left : 30}} onPress={()=>router.push('/leaderboard')} />
      <ScrollView
        stickyHeaderIndices={[1]}
        onScroll={(e) => {
          const y = e.nativeEvent.contentOffset.y;
          setShowStickyTitle(y > headerHeight);
        }}
        scrollEventThrottle={16}
      >

        <View
          style={styles.headerCenter}
          onLayout={(e) => setHeaderHeight(e.nativeEvent.layout.height)}
        >
          <View style={styles.headerIconCircle}>
           <Image source={require('@/assets/images/leaderQuran.jpg')}  style={{ width: "100%",
    height: "100%",}}/>
          </View>
          <Text style={styles.headerTitle}>Quranic</Text>
          <Text style={styles.headerSubtitle}>All members</Text>
          <TouchableOpacity style={styles.inviteBtn}>
            <Ionicons name="arrow-redo-sharp" size={20} color="#FFFFFF"/>
            <Text style={styles.inviteText}>Invite</Text>
          </TouchableOpacity>
        </View>

     
        <View style={styles.stickyContainer}>
          {showStickyTitle && <Text style={styles.stickyText}>Quranic</Text>}

          <View style={styles.tabsBar}>
            <TouchableOpacity
              style={[styles.tab, activeTab === "Streak" && styles.tabActive]}
              onPress={() => setActiveTab("Streak")}
            >
              <Text
                style={
                  activeTab === "Streak"
                    ? styles.tabTextActive
                    : styles.tabText
                }
              >
                Longest Streak
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.tab, activeTab === "Lessons" && styles.tabActive]}
              onPress={() => setActiveTab("Lessons")}
            >
              <Text
                style={
                  activeTab === "Lessons"
                    ? styles.tabTextActive
                    : styles.tabText
                }
              >
                Most Lessons
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        
        <View style={styles.listContent}>
          {activeTab === "Streak" ? (
            lessonsData.map((item, idx) => (
                <View key={item.rank} style={styles.cardWrapper}>
        
              <View
                style={[
                  styles.card,
                  { backgroundColor: getBackgroundColor(item.rank) },
                ]}
              >
                <View style={styles.boxee}>
                  <View style={styles.circle}>
                    <View
                      style={[
                        styles.rankCircle,
                        { backgroundColor: getCircleColor(item.rank , activeTab) },
                      ]}
                    >
                      <Text
                        style={[
                          styles.rankText,
                          item.rank <= 3 && { top: 14 },
                          { color: getTextColor(item.rank , activeTab) },
                        ]}
                      >
                        {item.rank}
                      </Text>
                      {item.rank <= 3 && (
                        <Ionicons
                          name="star"
                          size={25}
                          color={
                            item.rank === 1
                              ? "#EF8E38"
                              : item.rank === 2
                              ? "#98AAAC"
                              : "#BC9475"
                          }
                          style={styles.star}
                        />
                      )}
                    </View>
                  </View>

                  <View style={styles.nameIconaterCircle}>
                    <View style={styles.row}>
                      <View style={styles.nameScoreWrap}>
                        <Text style={styles.nameText} numberOfLines={1}>
                          {item.name}
                        </Text>
                        <Text
                          style={[
                            styles.scoreText,
                            { color: getLessonTextColor(item.rank , activeTab) },
                          ]}
                        >
                          {item.streak}
                        </Text>
                      </View>
                    </View>

                   
                    <View style={styles.statsRow}>
                      <View style={styles.statItem}>
                        <Entypo name="graduation-cap" color="#CBC9CC" size={18}/>
                        <Text style={styles.statValue}>{item.score}</Text>
                      </View>

                      <View style={styles.statItem}>
                        <Ionicons name="extension-puzzle" color="#CBC9CC" size={18} />
                        <Text style={styles.statValue}>{item.accuracy}</Text>
                      </View>

                      <View style={styles.statItem}>
                        <Ionicons name="flash"  color="#CBC9CC" size={18} />
                        <Text style={styles.statLabel}>Streak</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>

             
              {idx !== lessonsData.length - 1 && item.rank > 3 && (
                <View style={styles.cardDivider} />
              )}
            </View>
            ))
          ) : (
            leaderboardData.map((item, idx) => (
             <View key={item.rank} style={styles.cardWrapper}>
              
              <View
                style={[
                  styles.card,
                  { backgroundColor: getBackgroundColor(item.rank) },
                ]}
              >
                <View style={styles.boxee}>
                  <View style={styles.circle}>
                    <View
                      style={[
                        styles.rankCircle,
                        { backgroundColor: getCircleColor(item.rank , activeTab) },
                      ]}
                    >
                      <Text
                        style={[
                          styles.rankText,
                          item.rank <= 3 && { top: 14 },
                          { color: getTextColor(item.rank , activeTab) },
                        ]}
                      >
                        {item.rank}
                      </Text>
                      {item.rank <= 3 && (
                        <Ionicons
                          name="star"
                          size={25}
                          color={
                            item.rank === 1
                              ? "#EF8E38"
                              : item.rank === 2
                              ? "#98AAAC"
                              : "#BC9475"
                          }
                          style={styles.star}
                        />
                      )}
                    </View>
                  </View>

                  <View style={styles.nameIconaterCircle}>
                    <View style={styles.row}>
                      <View style={styles.nameScoreWrap}>
                        <Text style={styles.nameText} numberOfLines={1}>
                          {item.name}
                        </Text>
                        <Text
                          style={[
                            styles.scoreText,
                            { color: getLessonTextColor(item.rank ,activeTab) },
                          ]}
                        >
                          {item.score}
                        </Text>
                      </View>
                    </View>

             
                    <View style={styles.statsRow}>
                      <View style={styles.statItem}>
                       <Ionicons name="flash"  color="#CBC9CC" size={18}/>
                        <Text style={styles.statValue}>{item.streak}</Text>
                      </View>

                      <View style={styles.statItem}>
                        <Ionicons name="extension-puzzle" color="#CBC9CC" size={18}/>
                        <Text style={styles.statValue}>{item.accuracy}</Text>
                      </View>

                      <View style={styles.statItem}>
                        <Entypo name="graduation-cap" color="#CBC9CC" size={18} />
                        <Text style={styles.statLabel}>Lessons</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>

             
              {idx !== leaderboardData.length - 1 && item.rank > 3 && (
                <View style={styles.cardDivider} />
              )}
            </View>
            ))
          )}

         
          <View style={styles.ctaCard}>
            <Text style={styles.ctaTop}>Complete at least 4 lessons to</Text>
            <Text style={styles.ctaTop}>unlock your rank</Text>
            <TouchableOpacity>
              <Text style={styles.ctaButton}>GO TO LESSON</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default QuranicLeaderboardScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
  stickyContainer: {
    backgroundColor: "#FFFFFF",
  },
  stickyText: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 10,
    marginTop: 10,
    textAlign: "center",
  },
  headerCenter: {
    alignItems: "center",
    gap: 10,
    marginTop: 10,
    marginBottom: 10,
  },
  headerIconCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#F2EDE7",
    alignItems: "center",
    justifyContent: "center",
    overflow : "hidden"
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "500",
    color: "#000",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#85817E",
  },
  inviteBtn: {
    backgroundColor: "#F48B49",
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    
    
  },
  inviteText: { color: "#fff", fontSize: 15, fontWeight: "700" , left : 2 },
  tabsBar: {
    flexDirection: "row",
    marginBottom: 20,
    backgroundColor: "#F2EDE7",
    padding: 10,
    margin: 10,
    borderRadius: 10,
  },
  tab: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 15,
    alignItems: "center",
  },
  tabActive: {
    backgroundColor: "#FFFFFF",
  },
  tabText: { color: "#4F4E4A", fontSize: 13, fontWeight: "700" },
  tabTextActive: { color: "#F58949" },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 28,
  },
  cardWrapper: {
    marginBottom: 8,
  },
  boxee: {
    right: 8,
    flexDirection: "row",
  },
  card: {
    borderRadius: 10,
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginBottom: 12,
  },
  streakCard: {
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },
  lessonsCard: {
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  row: { flexDirection: "row", alignItems: "center" },
  circle: {
    justifyContent: "center",
  },
  rankCircle: {
    width: 60,
    height: 60,
    borderRadius: 40,
    backgroundColor: "#F2EDE7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 10,
  },
  rankText: { fontSize: 16, fontWeight: "bold", color: "#333", alignSelf: "center" },
  star: {
    alignSelf: "flex-start",
    bottom: -6,
    right: -38,
  },
  nameIconaterCircle: {
    top: 6,
    left: 5,
  },
  nameScoreWrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: 230,
  },
  nameText: { fontSize: 18, fontWeight: "500" },
  streakNameText: {
    fontWeight: "600",
    color: "#333",
  },
  lessonsNameText: {
    fontWeight: "700",
    color: "#2A2A2A",
  },
  scoreText: { fontSize: 18, color: "#81807E" },
  streakScoreText: {
    fontSize: 16,
    fontStyle: "italic",
  },
  lessonsScoreText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 5,
  },
  statItem: { flexDirection: "row" },
  statLabel: { fontSize: 14, color: "#85817E" ,marginLeft: 5},
  statValue: { fontSize: 14, color: "#666", marginLeft: 5 },
  cardDivider: {
    height: 1,
    backgroundColor: "#DDDBDB",
    top: 0,
  },
  ctaCard: {
    backgroundColor: "#EDF3F3",
    borderRadius: 17,
    padding: 16,
    marginTop: 6,
    alignItems: "center",
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
  },
  ctaTop: { fontSize: 14, color: "#474B4C", fontWeight: "500" },
  ctaButton: { fontSize: 14, color: "#73BDC6", letterSpacing: 0.6, fontWeight: "700", marginTop: 10 },
});