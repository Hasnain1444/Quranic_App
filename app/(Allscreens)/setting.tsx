import { AntDesign, EvilIcons, Feather, FontAwesome, FontAwesome6, SimpleLineIcons } from "@expo/vector-icons";
import React, { useState } from 'react';
import { Image, ScrollView, StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native';
import Footer from "./footer";
const SettingsScreen = () => {
  const [activeTab, setActiveTab] = useState('Settings');
  const [dailyReminders, setDailyReminders] = useState(false);
  const [prayerReminders, setPrayerReminders] = useState(false);
  const [inAppSounds, setInAppSounds] = useState(false);
  const [quizTimer, setQuizTimer] = useState(true);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
        <TouchableOpacity style={styles.sharebtn}>
          <Text style={styles.shareText}>Share App   </Text>
         <SimpleLineIcons name="share-alt" size={15} />

        </TouchableOpacity>
      </View>

      {/* User Email */}
      <Text style={styles.email}>hasnainbaloch1444@gmail.com</Text>

      {/* Tabs Section */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'Subscription' && styles.activeTab,
          ]}
          onPress={() => setActiveTab('Subscription')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'Subscription' && styles.activeTabText,
            ]}
          >
            Subscription
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tab,
            activeTab === 'Settings' && styles.activeTab,
          ]}
          onPress={() => setActiveTab('Settings')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'Settings' && styles.activeTabText,
            ]}
          >
            Settings
          </Text>
        </TouchableOpacity>
      </View>

      {/* Conditional Content Based on Active Tab */}
      {activeTab === 'Settings' && (
        <ScrollView style={styles.settingsContent}>
          <TouchableOpacity style={styles.option}>
            <View style={styles.optionLeft}>
             <AntDesign name='download'  size={20}  style={styles.optionIcon}/>
              <Text style={styles.optionText}>Offline lesson access</Text>
            </View>
            <FontAwesome6
              name='diamond'
              size={20}
              color ="#695DB4"
              style={[{right : 30}]}
            />
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <View style={styles.option}>
            <View style={styles.optionLeft}>
             <Feather name='sun' size={20} style={styles.optionIcon}/>
              <Text style={styles.optionText}>Daily reminders</Text>
            </View>
          <Text>Off</Text>
          </View>

          <View style={styles.option}>
            <View style={styles.optionLeft}>
             <FontAwesome6 name='person-praying'  size={20} style={styles.optionIcon}/>
              <Text style={styles.optionText}>Prayer reminder notifications</Text>
            </View>
                  <Switch
                trackColor={{ false: '#d3d3d3', true: '#00C4B4' }}
                thumbColor={prayerReminders ? '#fff' : '#f4f3f4'}
                ios_backgroundColor="#3e3e3e"
                onValueChange={setPrayerReminders}
                value={prayerReminders}
              />
          </View>

          <View style={styles.option}>
            <View style={styles.optionLeft}>
             <FontAwesome name='bell'  size={20} style={styles.optionIcon}/>
              <Text style={styles.optionText}>In-app sounds</Text>
            </View>
             <Switch
                trackColor={{ false: '#d3d3d3', true: '#00C4B4' }}
                thumbColor={inAppSounds? '#fff' : '#f4f3f4'}
                ios_backgroundColor="#3e3e3e"
                onValueChange={setInAppSounds}
                value={inAppSounds}
              />
         
          </View>

          <TouchableOpacity style={styles.option}>
            <View style={styles.optionLeft}>
              <FontAwesome6 
                name='stopwatch'
                size={20}
                style={styles.optionIcon}
              />
              <Text style={styles.optionText}>Default Quiz timer [60s]</Text>
            </View>
            <View style={styles.toggleContainer}>
              <FontAwesome6
              name='diamond'
              size={20}
              color ="#695DB4"
              style={[{right : 10}]}
            />
              <Switch
                trackColor={{ false: '#d3d3d3', true: '#00C4B4' }}
                thumbColor={quizTimer ? '#fff' : '#f4f3f4'}
                ios_backgroundColor="#3e3e3e"
                onValueChange={setQuizTimer}
                value={quizTimer}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.option}>
            <View style={styles.optionLeft}>
              <SimpleLineIcons
              name="globe"
                style={styles.optionIcon}
                size={20}
              />
              <Text style={styles.optionText}>Language</Text>
            </View>
            <View style={styles.language}>
              <Image
                source={{ uri: 'https://img.icons8.com/ios-filled/20/000000/usa.png' }}
                style={styles.flagIcon}
              />
              <Text style={styles.languageText}>English</Text>
            </View>
           
          </TouchableOpacity>

          <TouchableOpacity style={styles.option}>
            <View style={styles.optionLeft}>
              <FontAwesome6
               name ="book-open"
               size={20}
                style={styles.optionIcon}
              />
              <Text style={styles.optionText}>Quran translation</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.Toption ]}>
            <View style={styles.optionLeft}>
              <Text style={styles.optionText}>Rate the app</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.Toption}>
            <View style={styles.optionLeft}>
              
              <Text style={styles.optionText}>See what's new with Quranic</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
              <TouchableOpacity style={styles.option}>
            <View style={styles.optionLeft}>
              
              <Text style={styles.optionText}>Contact Us</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity>
            <Text style={styles.TextRed}>Sign out</Text>
          </TouchableOpacity>
           <TouchableOpacity>
            <Text style={styles.TextRed}>Delete account</Text>
          </TouchableOpacity>
          <Text style={styles.TextVer}> App Version 2.13.35</Text>
        </ScrollView>
      )}
      {activeTab === 'Subscription' && (
        <View>
        <View style={styles.freePlan}>
          <Text style={styles.planhea}>You're on the Free Plan</Text>
          <Text style={styles.freePlanText}>
            You're on the Free Plan. You have limited benefits.
          </Text>
          <Text style={styles.freePlanText}>Upgrade for the full experience</Text>
          <TouchableOpacity style={styles.viewBenefitsButton}>
            <Text style={styles.viewBenefitsText}>View Benefits  </Text>
             <FontAwesome6
              name='diamond'
              size={20}
              color ="#FFFF"
              style={[{}]}
            />
          </TouchableOpacity>
        </View>
        <View>
           <TouchableOpacity style={[styles.Toption ]}>
            
            <View style={styles.optionLeft}>
              <FontAwesome6 name='ticket-simple' size={20}  style={styles.optionIcon}/>
              <Text style={styles.optionText}>Redeem code</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
           <TouchableOpacity style={[styles.Toption ]}>
            <View style={styles.optionLeft}>
              <EvilIcons  name="refresh" size={30}  style={[styles.optionIcon ,{right : 5}]} />

              <Text style={[{right :10} , styles.optionText]}>Restore purchase</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
           <TouchableOpacity style={[styles.Toption ]}>
            <View style={styles.optionLeft}>
              <FontAwesome6 name='book-open' size={20}  style={styles.optionIcon}/>
              <Text style={styles.optionText}>Rate the app</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </TouchableOpacity>
        </View>
        </View>
        

      )}

      {/* Bottom Navigation (Placeholder) */}
      <Footer/>
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingTop: 10,
    paddingHorizontal: 20,
  },
  sharebtn:{
  flexDirection : "row",
  justifyContent : "center",
  alignItems : "center",
  backgroundColor : "#F2EDE9",
  paddingVertical : 10,
  paddingHorizontal : 20,
  borderRadius : 20

  },
  shareText : {
    color : "#030303" ,
    fontWeight : 'bold'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  shareIcon: {
    width: 24,
    height: 24,
  },
  email: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
  },
  tabs: {
     flexDirection: "row",
   
    marginBottom: 10,
    borderRadius: 5,
    backgroundColor: "#F2EDE7",
   
  },
  tab: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
   
    borderRadius: 10,
   
   
  },
  activeTab: {
    backgroundColor: '#FEFEFE',
    
  },
  tabText: {
    fontSize: 16,
    color: '#000',
  },
  activeTabText: {
    
    color : "#F68A48"
  },
  settingsContent: {
    paddingBottom : 20,
    padding: 10,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
   Toption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 15,
    
    borderBottomColor: '#ddd',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  optionIcon: {
    color : "#61B4BC", 
    marginRight: 10,
  },
  optionText: {
    fontSize: 18,
    color: '#030303',
  },
  badgeIcon: {
    width: 16,
    height: 16,
    marginRight: 5,
  },
  TextRed : {
    color : "#CC7171",
    marginTop : 20,
    marginBottom : 20,
    fontSize : 18
  },
  TextVer : {
    marginTop : 20,
    marginBottom : 90,
    color : "#85817E",
    fontSize : 18,
    textAlign : "center"

  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chevron: {
    fontSize: 18,
    color: '#ccc',
  },
  language: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  flagIcon: {
    width: 20,
    height: 14,
    marginRight: 5,
  },
  languageText: {
    fontSize: 16,
    color: '#666',
  },
  freePlan: {
    marginTop : 30,
    backgroundColor: '#ECEAF7',
    justifyContent : "center",
    alignItems : "center",
    borderRadius: 10,
    marginBottom: 20,
    paddingVertical : 20,
   
  },
  planhea:{
    fontSize : 20,
    fontWeight : "bold",
    marginBottom : 20

  },
  freePlanText: {
    fontSize: 14,
    color: '#333',
    
  },
  viewBenefitsButton: {
    backgroundColor: '#6B5DBF',
    paddingVertical: 10,
    borderRadius: 20,
    alignItems: 'center',
    marginTop: 30,
    paddingHorizontal : 80,
    flexDirection : 'row'
  },
  viewBenefitsText: {
    color: '#fff',
    fontSize: 16,
    fontWeight :"bold"
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#ddd',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  navIcon: {
    width: 24,
    height: 24,
  },
  activeNavIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#ff6200',
    position: 'absolute',
    top: -20,
    alignSelf: 'center',
  },
});

export default SettingsScreen;