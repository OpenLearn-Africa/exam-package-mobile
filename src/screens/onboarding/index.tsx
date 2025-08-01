import React, { useRef, useState, useEffect } from 'react';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import {
  View,
  Dimensions,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  type FlatList,
  type ViewToken,
} from 'react-native';
import { onboardingSlides } from './slides';
import Button from '@/components/Button';
import Text from '@/components/Text';
import { type OnboardingStackParamList } from '@/routes/OnboardingStack';
import { useTheme } from '@/contexts/ThemeContext';
import Flatlist from './components/Flatlist';
import ProgressDots from './components/ProgressDots';

const { width, height } = Dimensions.get('window');

export default function OnboardingScreen() {
  const smallHeight = height < 700;
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();

  const [currentPage, setCurrentPage] = useState(0);
  const [viewableItems] = useState<ViewToken[]>([]);
  const flatListRef = useRef<FlatList<any>>(null);
  const { theme } = useTheme();

  const handleViewableItemsChanged = useRef(({ viewableItems }: { viewableItems: ViewToken[] }) => {
    if (viewableItems && viewableItems.length > 0) {
      setCurrentPage(viewableItems[0].index!);
    }
  });

  useEffect(() => {
    if (!viewableItems[0] || currentPage === viewableItems[0].index) return;
    setCurrentPage(viewableItems[0].index!);
  }, [viewableItems]);

  //   const handleNext = () => {
  //     if (currentPage === onboardingSlides.length - 1) return;
  //     flatListRef.current.scrollToIndex({
  //       animated: true,
  //       index: currentPage + 1,
  //     });
  //   };

  const handleSkipToEnd = () => {
    flatListRef.current?.scrollToIndex({
      animated: true,
      index: onboardingSlides.length - 1,
    });
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        justifyContent: 'space-between',
        paddingBottom: 20,
        gap: 20,
      }}
    >
      <View
        style={{
          flex: 3,
          paddingBottom: 0,
        }}
      >
        <TouchableOpacity onPress={handleSkipToEnd}>
          <Text color="mainText" style={[styles.seeAll]}>
            Skip All
          </Text>
        </TouchableOpacity>
        <View style={styles.container}>
          <Flatlist
            data={onboardingSlides}
            width={width}
            smallHeight={smallHeight}
            onViewableItemsChanged={handleViewableItemsChanged.current}
            flatListRef={flatListRef}
          />
        </View>
      </View>

      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <ProgressDots total={onboardingSlides.length} currentIndex={currentPage} />
        <View style={{ gap: 10, paddingHorizontal: 20, marginTop: smallHeight ? 20 : 50 }}>
          <Button text="Get Started" onPress={() => navigation.navigate('SignUp')} />
          <Button variant="secondary" text="Login" onPress={() => navigation.navigate('Login')} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 5,
    width: '100%',
    position: 'relative',
    justifyContent: 'flex-end',
  },
  seeAll: { textAlign: 'right', paddingHorizontal: 20, paddingTop: 20, marginBottom: 10 },
});
