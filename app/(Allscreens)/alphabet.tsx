import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ImageBackground,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const AlphabetScreen = () => {
  const router = useRouter();
  const [headerHeight, setHeaderHeight] = React.useState(0);
  const [showStickyTitle, setShowStickyTitle] = React.useState(false);

  const handleLettersPress = () => {
    router.push('./letter');
  };

  const handleTwoLetterWordsPress = () => {
    router.push('./twoletters');
  };
  const handleThreeLettersPress = () => {
    router.push('./Threeletter');
  };
   const handleTanweenPress = () => {
    router.push('./Tanween');
  };
   const handleAbbreviationPress = () => {
    router.push('./Abbreviated');
  };
   const handleSukunPress = () => {
    router.push('./Sukun');
  };
  const handleShaddahPress = () => {
    router.push('./Shaddah');
  };
  const handleSunMoonPress = () => {
    router.push('./Sun');
  };
  const handleAlifMaqsurahPress = () => {
    router.push('./Alif');
  };


  const learningModules = [
    {
      id: 1,
      title: 'Letters',
      icon: require('@/assets/images/AlphaLe1.jpg'),
      onPress: handleLettersPress,
      touchable: true,
    },
    {
      id: 2,
      title: '2-letter words',
      icon: require('@/assets/images/Alpha22.jpg'),
      onPress: handleTwoLetterWordsPress,
      touchable: true,
    },
    {
      id: 3,
      title: '3-letter words',
      icon: require('@/assets/images/Alpha33.jpg'),
      onPress: handleThreeLettersPress,
      touchable: true,
    },
    {
      id: 4,
      title: 'Tanween',
      icon: require('@/assets/images/Alpha44.jpg'),
      onPress: handleTanweenPress,
      touchable: true,
    },
    {
      id: 5,
      title: 'Abbreviated Elongations',
      icon: require('@/assets/images/Alpha55.jpg'),
      onPress: handleAbbreviationPress,
      touchable: true,
    },
    {
      id: 6,
      title: 'Sukun',
      icon: require('@/assets/images/Alpha66.jpg'),
      onPress: handleSukunPress,
      touchable: true,
    },
    {
      id: 7,
      title: 'Shaddah',
      icon: require('@/assets/images/Alpha66.jpg'),
      onPress: handleShaddahPress,
      touchable: true,
    },
    {
      id: 8,
      title: 'Sun & Moon',
      icon: require('@/assets/images/Alpha66.jpg'),
      onPress: handleSunMoonPress,
      touchable: true,
    },
    {
      id: 9,
      title: 'Alif Maqsurah',
      icon: require('@/assets/images/Alpha66.jpg'),
      onPress: handleAlifMaqsurahPress,
      touchable: true,
    }
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        stickyHeaderIndices={[1]}
        onScroll={(e) => {
          const y = e.nativeEvent.contentOffset.y;
          setShowStickyTitle(y > headerHeight);
        }}
        scrollEventThrottle={16}
      >
       
        <View
          onLayout={(e) => setHeaderHeight(e.nativeEvent.layout.height)}
        >
          <ImageBackground
            source={require('@/assets/images/Alphahe.jpg')}
            style={styles.header}
          >
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back-outline" size={30} color="#000" />
            </TouchableOpacity>
            <View style={styles.headerContent}>
              <Text style={styles.title}>Alphabet</Text>
              <Text style={styles.subtitle}>9 chapters</Text>
            </View>
          </ImageBackground>
        </View>

    
        <View style={styles.stickyContainer}>
          {showStickyTitle && (
            <View style={styles.stickyHeaderRow}>
              <TouchableOpacity onPress={() => router.back()}>
                <Ionicons name="arrow-back-outline" size={30} color="#000" />
              </TouchableOpacity>
              <Text style={styles.stickyText}>Alphabet</Text>
            </View>
          )}
        </View>

       
        {learningModules.map((module) => (
          <TouchableOpacity
            key={module.id}
            style={[
              styles.moduleItem,
              !module.touchable && styles.moduleItemDisabled,
            ]}
            onPress={module.onPress}
            disabled={!module.touchable}
            activeOpacity={module.touchable ? 0.7 : 1}
          >
            <View style={styles.moduleIcon}>
              <ImageBackground
                source={module.icon}
                style={styles.iconBackground}
                imageStyle={styles.iconImage}
              >
                <View style={styles.iconOverlay} />
              </ImageBackground>
            </View>
            <Text
              style={[
                styles.moduleTitle,
                !module.touchable && styles.moduleTitleDisabled,
              ]}
            >
              {module.title}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#FEF5EE',
    paddingTop: 85,
    paddingBottom: 30,
    paddingHorizontal: 20,
    marginTop: 30,
    height: 250,
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    zIndex: 1,
  },
  headerContent: {
    marginTop: 40,
    marginBottom: 20,
  },
  stickyContainer: {
    backgroundColor: '#DEB7AA',
  },
  stickyHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  stickyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 15,
  },
  moduleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 20,
    paddingHorizontal: 15,
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
  },
  moduleItemDisabled: {
    opacity: 0.6,
  },
  moduleIcon: {
    width: 80,
    height: 80,
    borderRadius: 50,
    marginRight: 20,
    overflow: 'hidden',
    marginLeft: 15,
  },
  iconBackground: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconImage: {
    borderRadius: 25,
  },
  iconOverlay: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 25,
  },
  moduleTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
  },
  moduleTitleDisabled: {
    color: '#999999',
  },
});

export default AlphabetScreen;