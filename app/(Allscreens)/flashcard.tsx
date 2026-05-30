import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import {
    Alert,
    Animated,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import Footer from './footer';

const FlashcardScreen = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'cards' | 'list'>('cards');
  const [flippedCards, setFlippedCards] = useState<Set<number>>(new Set());

  const words = [
    { id: 1, arabic: 'و', english: 'Waw', translation: 'And', color: '#FFF8DC' },
    { id: 2, arabic: 'مَرْيَمَ', english: 'Maryam', translation: 'Mary', color: '#E6F3FF' },
    { id: 3, arabic: 'كِتَاب', english: 'Kitab', translation: 'Book', color: '#F0FFF0' },
    { id: 4, arabic: 'رَحْمَة', english: 'Rahma', translation: 'Mercy', color: '#FFF0F5' },
    { id: 5, arabic: 'عِلْم', english: 'Ilm', translation: 'Knowledge', color: '#F5F5DC' },
    { id: 6, arabic: 'صَلَاة', english: 'Salat', translation: 'Prayer', color: '#E0F6FF' },
    { id: 7, arabic: 'زَكَاة', english: 'Zakat', translation: 'Charity', color: '#F0F8FF' },
  ];

  const flipCard = (cardId: number) => {
    setFlippedCards(prev => {
      const newSet = new Set(prev);
      if (newSet.has(cardId)) {
        newSet.delete(cardId);
      } else {
        newSet.add(cardId);
      }
      return newSet;
    });
  };

  const playSound = (word: string) => {
    Alert.alert('Sound', `Playing pronunciation for: ${word}`);
  };

  const toggleFavorite = (cardId: number) => {
    Alert.alert('Favorite', `Toggled favorite for card ${cardId}`);
  };

  const FlashCard = ({ word }: { word: any }) => {
    const isFlipped = flippedCards.has(word.id);
    const flipAnim = useRef(new Animated.Value(0)).current;
    const [isAnimating, setIsAnimating] = useState(false);

    const flipCardWithAnimation = () => {
      if (isAnimating) return;
      
      setIsAnimating(true);
      
     
      const targetValue = isFlipped ? 0 : 1;
      
      
      Animated.timing(flipAnim, {
        toValue: targetValue,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
     
        flipCard(word.id);
        setIsAnimating(false);
      });
    };

    const frontInterpolate = flipAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['0deg', '180deg'],
    });

    const backInterpolate = flipAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['180deg', '360deg'],
    });

    const frontAnimatedStyle = {
      transform: [{ rotateY: frontInterpolate }],
    };

    const backAnimatedStyle = {
      transform: [{ rotateY: backInterpolate }],
    };

    return (
      <View style={styles.flashcardContainer}>
      
        <Animated.View 
          style={[
            styles.flashcard, 
            { backgroundColor: word.color },
            frontAnimatedStyle
          ]}
        >
          <TouchableOpacity
            style={styles.cardTouchable}
            onPress={flipCardWithAnimation}
            activeOpacity={0.9}
          >
            <View style={styles.cardHeader}>
              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => toggleFavorite(word.id)}
              >
                <Ionicons name="star-outline" size={20} color="#999" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.soundButton}
                onPress={() => playSound(word.arabic)}
              >
                <Ionicons name="volume-medium" size={20} color="#666" />
              </TouchableOpacity>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.arabicText}>{word.arabic}</Text>
              <Text style={styles.tapText}>Tap to translate</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>


        <Animated.View 
          style={[
            styles.flashcard, 
            { backgroundColor: word.color },
            backAnimatedStyle
          ]}
        >
          <TouchableOpacity
            style={styles.cardTouchable}
            onPress={flipCardWithAnimation}
            activeOpacity={0.9}
          >
            <View style={styles.cardHeader}>
              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => toggleFavorite(word.id)}
              >
                <Ionicons name="star-outline" size={20} color="#999" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.soundButton}
                onPress={() => playSound(word.arabic)}
              >
                <Ionicons name="volume-medium" size={20} color="#666" />
              </TouchableOpacity>
            </View>
            <View style={styles.cardContent}>
              <Text style={styles.englishText}>{word.english}</Text>
              <Text style={styles.translationText}>{word.translation}</Text>
            </View>
          </TouchableOpacity>
        </Animated.View>
      </View>
    );
  };

  const ListItem = ({ word }: { word: any }) => (
    <View style={styles.listItem}>
      <View style={styles.listItemContent}>
        <Text style={styles.listArabic}>{word.arabic}</Text>
        <View style={styles.listItemRight}>
          <Text style={styles.listEnglish}>{word.english}</Text>
          <Text style={styles.listTranslation}>{word.translation}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={styles.listSoundButton}
        onPress={() => playSound(word.arabic)}
      >
        <Ionicons name="volume-medium" size={20} color="#666" />
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
    
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        
        <View style={styles.headerContent}>
          <Text style={styles.title}>Words</Text>
          <Text style={styles.subtitle}>Showing {words.length} of {words.length}</Text>
        </View>

        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.filterButton}>
            <Ionicons name="options" size={16} color="#FFF" />
            <Text style={styles.filterText}>Filters</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={20} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

 
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'cards' && styles.activeTab]}
          onPress={() => setActiveTab('cards')}
        >
          <Text style={[styles.tabText, activeTab === 'cards' && styles.activeTabText]}>
            Cards
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'list' && styles.activeTab]}
          onPress={() => setActiveTab('list')}
        >
          <Text style={[styles.tabText, activeTab === 'list' && styles.activeTabText]}>
            List
          </Text>
        </TouchableOpacity>
      </View>

     
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={true}
        contentContainerStyle={styles.scrollContent}
      >
        {activeTab === 'cards' ? (
          <View style={styles.cardsContainer}>
             {words.map((word) => (
               <FlashCard key={word.id} word={word} />
             ))}
          </View>
        ) : (
          <View style={styles.listContainer}>
            {words.map((word) => (
              <ListItem key={word.id} word={word} />
            ))}
          </View>
        )}
      </ScrollView>

      <Footer />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    marginRight: 15,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 14,
    color: '#999',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FF8C42',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    marginRight: 10,
  },
  filterText: {
    color: '#FFF',
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  searchButton: {
    padding: 8,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginHorizontal: 2,
  },
  activeTab: {
    backgroundColor: '#FFF8DC',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#666',
  },
  activeTabText: {
    color: '#FF8C42',
  },
  content: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollContent: {
    paddingBottom: 20,
  },
  cardsContainer: {
    paddingHorizontal: 20,
  },
  flashcardContainer: {
    height: 200,
    marginBottom: 15,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  flashcard: {
    position: 'absolute',
    width: '100%',
    height: 200,
    borderRadius: 12,
    backfaceVisibility: 'hidden',
  },
  cardTouchable: {
    flex: 1,
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  favoriteButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  soundButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  arabicText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
    textAlign: 'center',
  },
  tapText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  englishText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  translationText: {
    fontSize: 18,
    color: '#666',
    textAlign: 'center',
  },
  listContainer: {
    paddingHorizontal: 20,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    paddingHorizontal: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  listItemContent: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  listArabic: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginRight: 15,
    minWidth: 60,
  },
  listItemRight: {
    flex: 1,
  },
  listEnglish: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  listTranslation: {
    fontSize: 14,
    color: '#666',
  },
  listSoundButton: {
    padding: 8,
  },
});

export default FlashcardScreen;
