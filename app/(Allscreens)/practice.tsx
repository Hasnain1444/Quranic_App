import { MaterialIcons } from "@expo/vector-icons";
import { useRouter } from 'expo-router';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Footer from "./footer";
const PracticeScreen = () => {
  const router = useRouter();

  const handleMyWordsPress = () => {
    router.push('./flashcard');
  };

  return (
   <View style={styles.container}>
    <View style={styles.frame}>
     <Text style={styles.heading}>Practice</Text>
     <View style={styles.cardsContainer}>
      <TouchableOpacity style={[styles.card, styles.quizCard]} onPress={() => router.push('./practiceQuiz')}>
        <View style={styles.cardIcon}>
          <Image source={require('@/assets/images/pracQuiz.jpg')} resizeMode='contain' style={styles.cardimg}/>
        </View>
        <Text style={styles.cardTitle}>Quiz</Text>
        <View style={styles.cardsubarrow}>
          <Text style={[styles.cardSubtitle, { color: "#CE985D" }]}>Review Words</Text>
          <MaterialIcons name='keyboard-arrow-right' size={20} color="#CE985D" />
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.card, styles.myWordsCard]} onPress={handleMyWordsPress}>
        <View style={styles.cardIcon}>
          <Image source={require('@/assets/images/pracWord.jpg')} resizeMode='contain' style={styles.cardimg}/>
        </View>
        <Text style={styles.cardTitle}>My Words</Text>
        <View style={styles.cardsubarrow}>
          <Text style={[styles.cardSubtitle, { color: "#3E97CB" }]}>Flashcards</Text>
          <MaterialIcons name='keyboard-arrow-right' size={20} color="#3E97CB" />
        </View>
      </TouchableOpacity>
     </View>
       <View style={styles.cardsContainer}>
      <TouchableOpacity style={[styles.card, styles.reciteCard]}>
        <View style={styles.cardIcon}>
          <Image source={require('@/assets/images/pracRecite.jpg')} resizeMode='contain' style={styles.cardimg}/>
        </View>
        <Text style={styles.cardTitle}>Recite</Text>
        <View style={styles.cardsubarrow}>
          <Text style={[styles.cardSubtitle, { color: "#7C8DCF" }]}>With other</Text>
          <MaterialIcons name='keyboard-arrow-right' color="#7C8DCF" size={20} />
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.card, styles.translateCard]}>
        <View style={styles.cardIcon}>
          <Image source={require('@/assets/images/pracTranslation.jpg')} resizeMode='contain' style={styles.cardimg} />
        </View>
        <Text style={styles.cardTitle}>Translate</Text>
        <View style={styles.cardsubarrow}>
          <Text style={[styles.cardSubtitle, { color: "#B87885" }]}>Quranic{"\n"}Verses</Text>
          <MaterialIcons name='keyboard-arrow-right' color="#B87885" size={20} />
        </View>
      </TouchableOpacity>
     </View>
     <TouchableOpacity style={styles.prayCard}>
      <View style={styles.PraycardIcon}>
        <Image source={require('@/assets/images/pracPray.jpg')} resizeMode='contain' style={styles.cardimg} />
      </View>
      <View style={{ flex: 1, marginLeft: 15 }}>
        <Text style={styles.PraycardTitle}>Pray</Text>
        <Text style={[styles.cardSubtitle, { color: "#649585" }]}>Set reminders</Text>
      </View>
      <MaterialIcons name='keyboard-arrow-right' color="#649585" size={24} />
     </TouchableOpacity>
    </View>
    <Footer/>
   </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  frame: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    backgroundColor: '#FFFFFF',
  },
  heading: {
    fontFamily: 'Noto Serif',
    fontStyle: 'normal',
    fontWeight: '700',
    fontSize: 31,
    marginBottom: 30,
    color: '#000000',
  },
  cardsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  card: {
    width: '48%',
    height: 180,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  quizCard: { backgroundColor: '#FEFACB' },
  myWordsCard: { backgroundColor: '#E8F6FF' },
  reciteCard: { backgroundColor: '#F3EFFE' },
  translateCard: { backgroundColor: '#FFF1EE' },
  prayCard: { 
    backgroundColor: '#E0F5EE',
    height: 100,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 20,
    paddingHorizontal: 20,
    marginTop: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  cardIcon: {
    width: 50,
    height: 60,
    overflow: 'hidden',
    marginBottom: 10,
    alignSelf: 'center',
  },
  PraycardIcon: {
    width: 50,
    height: 60,
    overflow: 'hidden',
  },
  cardimg: {
    width: '100%',
    height: '100%'
  },
  cardsubarrow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: {
    fontFamily: 'Noto Serif',
    fontStyle: 'normal',
    fontWeight: '700',
    fontSize: 22,
    lineHeight: 30,
    color: '#020000',
    marginBottom: 5,
    textAlign: 'center',
  },
  PraycardTitle: {
    fontFamily: 'Noto Serif',
    fontStyle: 'normal',
    fontWeight: '700',
    fontSize: 22,
    lineHeight: 30,
    color: '#020000',
  },
  cardSubtitle: {
    fontFamily: 'Noto Serif',
    fontStyle: 'normal',
    fontWeight: '600',
    fontSize: 16,
    textAlign: 'center',
    marginRight: 5,
  },
});

export default PracticeScreen;