import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';

import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import ScreenWrapper from '@/styles/ScreenWrapper';
import React from 'react';
import { View } from 'react-native';
import Button from '@/components/Button';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';
import PhoneInput from '@/components/Inputs/PhoneNumberInput';
import useAddPhoneNumber from './hooks/useAddPhoneNumber';

export default function PhoneNumber() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { addPhoneNumber, isLoading, error } = useAddPhoneNumber();

  const schema = yup.object().shape({
    phoneNumber: yup.string().min(10).max(10).required(`Required`),
  });

  const {
    handleSubmit,
    control,
    formState: { isValid, errors },
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
    shouldFocusError: true,
  });

  return (
    <ScreenWrapper style={{ flex: 1, backgroundColor: theme.colors.background, paddingTop: 32 }}>
      <View>
        <Text weight={700} style={{ fontSize: 24, marginBottom: 16 }}>
          Provide Phone Number
        </Text>

        <Text color="secondaryText" fontSize={14} weight={400}>
          Provide your valid phone number for verification.
        </Text>
      </View>

      <View style={{ marginTop: 30, gap: 24 }}>
        <Controller
          control={control}
          name="phoneNumber"
          rules={{
            required: true,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <PhoneInput
              value={value}
              placeholder="Enter your phone number"
              label="Phone number"
              onChangeText={onChange}
              onBlur={onBlur}
              {...(errors?.phoneNumber && { error: errors?.phoneNumber })}
            />
          )}
        />
      </View>

      <View style={{ marginTop: 40 }}>
        {error && (
          <Text textAlign="center" color="error" style={{ marginBottom: 12 }}>
            {error}
          </Text>
        )}
        <Button
          disabled={!isValid}
          loading={isLoading}
          text="Continue"
          onPress={handleSubmit((data) => {
            addPhoneNumber(
              {
                phone: `+234${data.phoneNumber}`,
              },
              {
                onSuccess() {
                  Navigation.navigate('VerifyPhone', { phone: `+234${data.phoneNumber}` });
                },
              },
            );
          })}
        />
      </View>
    </ScreenWrapper>
  );
}
