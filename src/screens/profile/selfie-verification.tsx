import HeaderNav from '@/components/HeaderNav';
import { useTheme } from '@/contexts/ThemeContext';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';
import { Image, ImageSourcePropType, SafeAreaView, View } from 'react-native';
// import { useQoreIdSdk, , utils } from '@qore-id/react-native-qoreid-sdk';
import FaceScanningImage from '@/assets/images/face-scanning.png';
import Button from '@/components/Button';
import Text from '@/components/Text';
import { useAuth } from '@/hooks/useAuth';
import { useQoreIdSdk, QoreIdSdk } from '@qore-id/react-native-qoreid-sdk';

export default function SelfieVerification() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { currentUser } = useAuth();

  const formData = {
    clientId: 'SYM4JS8BBMP0H8UJNYU6',
    productCode: 'liveness_ocr',
    customerReference: currentUser.id,
    applicantData: {
      firstName: currentUser?.firstname,
      lastName: currentUser?.lastname,
      gender: currentUser?.email,
      email: currentUser?.email,
      phone: currentUser?.phone,
    },
    ocrAcceptedDocuments: [
      'DRIVERS_LICENSE_NGA',
      'VOTERS_CARD_NGA',
      'NIN_SLIP_NGA',
      'PASSPORT_NGA',
    ],
  };

  console.log(currentUser?.phone);
  const callback = (data: any) => {
    console.debug({ data });
  };

  const { launchQoreId } = useQoreIdSdk({
    onResult: callback,
  });

  function onSubmit() {
    launchQoreId(formData);
  }

  // function onSubmit2() {
  //   QoreIdSdk.launch(formData);
  // }

  // useEffect(() => {
  //   const unsubscribe = QoreIdSdk.events(callback);
  //   return () => {
  //     unsubscribe();
  //   };
  // }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ flex: 1, paddingVertical: 24, justifyContent: 'space-between' }}>
        <View>
          <HeaderNav onBack={Navigation.goBack} title={`Selfie Verification`} />

          <View style={{ maxWidth: '80%', marginHorizontal: 'auto' }}>
            <Text textAlign="center" color="secondaryText">
              Quickly and securely access your MyEC app using Face ID.
            </Text>
          </View>
        </View>

        <View>
          <Image
            source={FaceScanningImage as ImageSourcePropType}
            style={{ width: 220, height: 220, marginHorizontal: 'auto', marginBottom: 24 }}
          />
        </View>

        <Button text="Start Verification" onPress={onSubmit} />
      </ScreenWrapper>
    </SafeAreaView>
  );
}
