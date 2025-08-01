import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import OnboardingNavigation from './OnboardingStack';
import Toast from 'react-native-toast-message';
import { View, ActivityIndicator, SafeAreaView, Platform, Alert } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import messaging from '@react-native-firebase/messaging';
import DashboardTabs from './DashboardTab';
import { navigationRef } from './RootNavigation';
import { getItemAsyncStorage, storeAsyncStorage } from '@/utils/asyncStorage';
import { useAuth } from '@/hooks/useAuth';
import LockScreenModal from '@/components/LockScreen';
import {
  requestAndroidPushNotificationPermission,
  requestMessagingPermission,
} from '@/utils/firebase';

export default function Routes() {
  const { theme } = useTheme();
  // const [isLogin, setIsLogin] = useState<undefined | string>(undefined);
  const [isFirstLaunch, setIsFirstLaunch] = useState<boolean | null>(null);
  const { currentUser, isLoggedIn, token } = useAuth();

  const linking = {
    prefixes: ['myecurrency://'],
  };

  // async function retrieveLogin() {
  //   const value = await getItemAsyncStorage(ACCESS_TOKEN_STORAGE_KEY);
  //   setIsLogin(value);
  // }

  useEffect(() => {
    // retrieveLogin();
  }, [currentUser]);

  useEffect(() => {
    getItemAsyncStorage('alreadyLaunched').then((value) => {
      if (value === null || value === undefined) {
        storeAsyncStorage('alreadyLaunched', 'true');
        setIsFirstLaunch(true);
      } else {
        setIsFirstLaunch(false);
      }
    });
  }, []);

  useEffect(() => {
    const unsubscribe = messaging().onMessage(async (remoteMessage) => {
      Alert.alert('A new FCM message arrived!', JSON.stringify(remoteMessage));
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    const requestUserPermission = async () => {
      try {
        if (Platform.OS === 'android') {
          requestAndroidPushNotificationPermission();
        }
        await requestMessagingPermission();
      } catch (e) {
        console.log(e);
      }
    };

    requestUserPermission();
  }, []);

  const isActiveSession = isLoggedIn;
  const sleepMode = currentUser?.access_code && !isLoggedIn && !!token;

  if (isFirstLaunch === null) {
    return null;
  } else {
    return (
      <>
        {!sleepMode && (
          <NavigationContainer
            ref={navigationRef}
            linking={linking}
            fallback={<ActivityIndicator color="black" size="large" />}
          >
            {isActiveSession ? (
              <View style={{ flex: 1, backgroundColor: theme.colors.background }}>
                <DashboardTabs />
                <Toast />
              </View>
            ) : (
              <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
                <OnboardingNavigation isFirstLaunch />
              </SafeAreaView>
            )}
          </NavigationContainer>
        )}

        {sleepMode && <LockScreenModal show={sleepMode} />}
      </>
    );
  }
}
