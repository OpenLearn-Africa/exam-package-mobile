import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import Button from '@/components/Button';
import PinScreen from '@/components/PinScreen';
import { ChevronLeft, LockKeyholeIcon } from 'lucide-react-native';
import Text from '../Text';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useTheme } from '@/contexts/ThemeContext';
import { Error, Success } from '@/components/Icons';
import { useAuth } from '@/hooks/useAuth';
import CreateSecurityCode from './CreateSecurityCode';

interface SecurityCodeProps {
  show: boolean;
  onPinComplete: (data: {
    value: string;
    arrayValue: (string | number)[];
    clear: () => void;
  }) => void;
  onHide?: () => void;
  onBack: () => void;
  loading?: boolean;
  error?: { message?: string; title?: string };
  onContinue: () => void;
  success?: { message?: string; title?: string };
}

export default function SecurityCode({
  show,
  onPinComplete,
  onBack,
  loading = false,
  error,
  success,
  onContinue,
}: SecurityCodeProps) {
  const { currentUser } = useAuth();
  const { theme } = useTheme();
  const [animation, setAnimation] = useState<'none' | 'fade' | 'slide'>('slide');

  console.log(currentUser?.txn_pin);

  useEffect(() => {
    if (error || success) {
      setAnimation('none');
    } else {
      setAnimation('slide');
    }
  }, [error, success]);

  const title = success ? success?.title || 'Action successful' : error?.title || 'Action failed';
  const description = success
    ? success?.message || 'Action has been completed successfully'
    : error?.message || 'Action could not be completed';

  return (
    <Modal visible={show} animationType={animation}>
      {currentUser?.txn_pin ? (
        !error && !success ? (
          <SafeAreaView style={{ flex: 1 }}>
            <View style={{ flex: 1 }}>
              <ScreenWrapper style={styles.container}>
                {!loading ? (
                  <View style={{ flex: 1, justifyContent: 'space-between', paddingBottom: 24 }}>
                    <TouchableOpacity
                      style={{ width: 24, height: 24, marginBottom: 40 }}
                      onPress={onBack}
                    >
                      <ChevronLeft size={30} />
                    </TouchableOpacity>

                    <View>
                      <View>
                        <View
                          style={{
                            backgroundColor: theme.colors.grey1,
                            borderRadius: 50,
                            width: 75,
                            height: 75,
                            marginBottom: 32,
                            marginHorizontal: 'auto',
                            justifyContent: 'center',
                            alignItems: 'center',
                          }}
                        >
                          <LockKeyholeIcon size={32} />
                        </View>
                        <Text
                          weight={600}
                          fontSize={20}
                          textAlign="center"
                          style={{ marginBottom: 5 }}
                        >
                          Enter Transaction PIN
                        </Text>
                        <Text color="darkGrey" fontSize={12} textAlign="center">
                          Please enter your transaction PIN to continue.
                        </Text>
                      </View>

                      <View style={styles.pinWrapper}>
                        <PinScreen length={4} componentSpacing={100} onComplete={onPinComplete} />
                      </View>
                    </View>
                  </View>
                ) : (
                  <View style={{ flex: 1, justifyContent: 'center' }}>
                    <ActivityIndicator size="large" color={theme.colors.secondaryText} />
                  </View>
                )}
              </ScreenWrapper>
            </View>
          </SafeAreaView>
        ) : (
          <View style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.3)' }}>
            <View
              style={{
                backgroundColor: theme.colors.background,
                position: 'absolute',
                bottom: 30,
                left: 10,
                right: 10,
                borderRadius: 32,
                paddingHorizontal: 24,
                paddingTop: 40,
                paddingBottom: 20,
              }}
            >
              {success ? <Success /> : <Error />}

              <View style={{ marginTop: 24 }}>
                <Text weight={600} textAlign="center" fontSize={20} style={{ marginBottom: 20 }}>
                  {title}
                </Text>
                <Text style={{ lineHeight: 20 }} textAlign="center">
                  {description}
                </Text>
              </View>

              <View style={{ marginTop: 40 }}>
                <Button text={error ? 'Try again' : 'Continue'} onPress={onContinue} />
              </View>
            </View>
          </View>
        )
      ) : (
        <CreateSecurityCode
          onBack={onBack}
          message="Your transaction PIN has been created successfully. Proceed to complete your pending transaction."
        />
      )}
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: 20 },
  pinWrapper: {
    marginTop: 50,
  },
});
