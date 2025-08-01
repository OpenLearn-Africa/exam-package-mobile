import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Modal, SafeAreaView, View } from 'react-native';
import Text from '../Text';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useTheme } from '@/contexts/ThemeContext';
import PinScreen from '../PinScreen';
import { useAuth } from '@/hooks/useAuth';
import { capitalizeFirstLetter } from '@/utils/capitalizeFirstLetter';
import useLoginUser from '@/screens/login/hooks/useLoginUser';
import ModalComponent from '../Modal/ModalComponent';
import ModalWrapper from '@/styles/ModalWrapper';
import Button from '../Button';
import { Error } from '../Icons';

type Props = {
  show: boolean;
};

export default function LockScreenModal({ show }: Props) {
  const { theme } = useTheme();
  const { currentUser, logout } = useAuth();
  const [animation, setAnimation] = useState<'none' | 'fade' | 'slide'>('slide');
  const { loginUser, error, isLoading, reset } = useLoginUser();

  useEffect(() => {
    if (error) {
      setAnimation('none');
    } else {
      setAnimation('slide');
    }
  }, [error]);

  const onPinComplete = (value: { value: string }) => {
    loginUser({
      userInfo: currentUser?.email,
      password: value?.value,
      accessCode: true,
      source: 'APP',
      fcmToken: '1eewwe',
    });
  };

  return (
    <>
      {!error && (
        <Modal visible={show} animationType={animation}>
          <SafeAreaView style={{ backgroundColor: theme.colors.background, flex: 1 }}>
            <ScreenWrapper
              style={{ paddingVertical: 32, flex: 1, justifyContent: 'space-between' }}
            >
              {!isLoading ? (
                <>
                  <View>
                    <View
                      style={{
                        width: 80,
                        height: 80,
                        borderRadius: 50,
                        backgroundColor: theme.colors.primary,
                        alignSelf: 'center',
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <Text color="background" weight={600} fontSize={32}>
                        {capitalizeFirstLetter(
                          currentUser?.firstname ? currentUser?.firstname[0] : '',
                        )}
                      </Text>
                    </View>
                    <View style={{ marginTop: 31 }}>
                      <Text
                        weight={600}
                        fontSize={20}
                        textAlign="center"
                        style={{ marginBottom: 12 }}
                      >
                        Welcome back
                        {currentUser?.firstname
                          ? `, ${capitalizeFirstLetter(currentUser?.firstname)}`
                          : ''}
                      </Text>

                      <Text color="darkGrey" textAlign="center">
                        Enter your 6-digits access code to login
                      </Text>
                    </View>
                  </View>

                  <View style={{}}>
                    <PinScreen
                      length={6}
                      componentSpacing={100}
                      onComplete={onPinComplete}
                      onLogout={logout}
                    />
                  </View>
                </>
              ) : (
                <View style={{ flex: 1, justifyContent: 'center' }}>
                  <ActivityIndicator size="large" color={theme.colors.secondaryText} />
                </View>
              )}
            </ScreenWrapper>
          </SafeAreaView>
        </Modal>
      )}

      {error && (
        <ModalComponent visible transparent>
          <ModalWrapper>
            <Error />

            <View style={{ marginTop: 24 }}>
              <Text weight={600} textAlign="center" fontSize={20} style={{ marginBottom: 20 }}>
                Login failed
              </Text>
              <Text style={{ lineHeight: 20 }} textAlign="center">
                {error}
              </Text>
            </View>

            <View style={{ marginTop: 40 }}>
              <Button text="Try again" onPress={reset} />
            </View>
          </ModalWrapper>
        </ModalComponent>
      )}
    </>
  );
}
