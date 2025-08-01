import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';

import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import ScreenWrapper from '@/styles/ScreenWrapper';
import React from 'react';
import { View } from 'react-native';
import TextInput from '@/components/Inputs/TextInput';
import Button from '@/components/Button';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';
import { useAuth } from '@/hooks/useAuth';
import useAddPersonalInfo from './hooks/useAddPersonalInfo';

export default function PersonalInfo() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { addPersonalInfo, isLoading, error } = useAddPersonalInfo();
  const { saveUser } = useAuth();

  const schema = yup.object().shape({
    firstname: yup.string().required(`Required`),
    lastname: yup.string().required(`Required`),
    username: yup.string().required(`Required`),
    middlename: yup.string().optional(),
    referral: yup.string().optional(),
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
          Personal Information
        </Text>

        <Text color="secondaryText" fontSize={14} weight={400}>
          Provide your personal information as they are on your{' '}
          <Text color="mainText">legal document.</Text>
        </Text>
      </View>

      <View style={{ marginTop: 30, gap: 24 }}>
        <Controller
          control={control}
          name="firstname"
          rules={{
            required: true,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              value={value}
              placeholder="Enter your first name"
              label="First name"
              onChangeText={onChange}
              onBlur={onBlur}
              {...(errors?.firstname && { error: errors?.firstname })}
            />
          )}
        />

        <Controller
          control={control}
          name="lastname"
          rules={{
            required: true,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              value={value}
              placeholder="Enter your last name"
              label="Last name"
              onChangeText={onChange}
              onBlur={onBlur}
              {...(errors?.lastname && { error: errors?.lastname })}
            />
          )}
        />

        <Controller
          control={control}
          name="middlename"
          rules={{
            required: true,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              value={value}
              placeholder="Enter your middle name"
              label="Middle name"
              onChangeText={onChange}
              onBlur={onBlur}
              endAdornment={
                <Text color="secondaryText" fontSize={12}>
                  Optional
                </Text>
              }
              {...(errors?.middlename && { error: errors?.middlename })}
            />
          )}
        />

        <Controller
          control={control}
          name="username"
          rules={{
            required: true,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              value={value}
              placeholder="Enter username"
              label="Username"
              onChangeText={onChange}
              onBlur={onBlur}
              {...(errors?.username && { error: errors?.username })}
            />
          )}
        />

        <Controller
          control={control}
          name="referral"
          rules={{
            required: true,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              value={value}
              placeholder="Your Referral Code"
              label="Referral code"
              onChangeText={onChange}
              onBlur={onBlur}
              endAdornment={
                <Text color="secondaryText" fontSize={12}>
                  Optional
                </Text>
              }
              {...(errors?.referral && { error: errors?.referral })}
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
            addPersonalInfo(data, {
              onSuccess(response) {
                saveUser(response.data.data);
                Navigation.navigate('PhoneNumber');
              },
            });
          })}
        />
      </View>
    </ScreenWrapper>
  );
}
