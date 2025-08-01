import { yupResolver } from '@hookform/resolvers/yup';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';

import Text from '@/components/Text';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { ChevronLeft } from 'lucide-react-native';
import React from 'react';
import { Controller } from 'react-hook-form';
import { TouchableOpacity, View } from 'react-native';
import TextInput from '@/components/Inputs/TextInput';
import Button from '@/components/Button';
import { passwordStrength } from '@/utils/validations';
import PasswordValidator from '@/components/PasswordValidator';
import useCreatePassword from '../hooks/useCreatePassword';
import { useAuth } from '@/hooks/useAuth';
import { storeAsyncStorage } from '@/utils/asyncStorage';

export default function CreatePassword() {
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const route = useRoute();
  const email = (route.params as { email: string }).email;
  const token = (route.params as { token: string }).token;
  const { createPassword, isLoading, error } = useCreatePassword();
  const { saveAuthTokenToStorage } = useAuth();

  const passwordErrorMessage: string =
    'Your new password doesn’t meet the required strength. Please try again';

  const schema = yup.object().shape({
    password: yup
      .string()
      .required('Required')
      .test('strong password', passwordErrorMessage, (value) => passwordStrength(value)),
    passwordConfirmation: yup
      .string()
      .required('Required')
      .oneOf([yup.ref('password')], 'The passwords you’ve entered don’t match. Please try again'),
  });

  const {
    handleSubmit,
    control,
    watch,
    formState: { isValid, errors },
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
    shouldFocusError: true,
  });

  const password = watch('password');

  return (
    <ScreenWrapper style={{ flex: 1, paddingTop: 32 }}>
      <View style={{ marginBottom: 24, marginLeft: -10 }}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <ChevronLeft size={30} />
        </TouchableOpacity>
      </View>

      <View style={{ marginBottom: 32 }}>
        <Text weight={700} style={{ fontSize: 24, marginTop: 10 }}>
          Create password
        </Text>
        <Text color="secondaryText" style={{ marginTop: 16 }}>
          Create a secure password for your account
        </Text>
      </View>

      <View style={{ marginBottom: 30, gap: 24 }}>
        <View>
          <Controller
            control={control}
            name="password"
            rules={{
              required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                isPassword
                value={value}
                placeholder="Enter your password"
                label="Password"
                onChangeText={onChange}
                onBlur={onBlur}
                {...(errors?.password && { error: errors?.password })}
              />
            )}
          />
          <View style={{ marginTop: 10 }}>
            <PasswordValidator password={password} />
          </View>
        </View>

        <Controller
          control={control}
          name="passwordConfirmation"
          rules={{
            required: true,
          }}
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              isPassword
              value={value}
              placeholder="Enter your password"
              label="Confirm Password"
              onChangeText={onChange}
              onBlur={onBlur}
              {...(errors?.passwordConfirmation && { error: errors?.passwordConfirmation })}
            />
          )}
        />

        {error && (
          <Text textAlign="center" color="error" style={{ marginBottom: 12 }}>
            {error}
          </Text>
        )}
        <Button
          text="Continue"
          disabled={!isValid}
          loading={isLoading}
          onPress={handleSubmit((data) => {
            createPassword(
              {
                email,
                password: data.password,
                token,
              },
              {
                onSuccess(response) {
                  storeAsyncStorage('email', response.data.data?.user?.email);
                  saveAuthTokenToStorage(response.data.data?.token?.access_token);
                  navigation.navigate('PersonalInfo');
                },
              },
            );
          })}
        />
      </View>
    </ScreenWrapper>
  );
}
