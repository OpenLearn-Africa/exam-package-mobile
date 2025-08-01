import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import HeaderNav from '@/components/HeaderNav';
import { useTheme } from '@/contexts/ThemeContext';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { SafeAreaView, View } from 'react-native';
import Text from '@/components/Text';
import TextInput from '@/components/Inputs/TextInput';
import Button from '@/components/Button';
import { passwordStrength } from '@/utils/validations';
import PasswordValidator from '@/components/PasswordValidator';
import useUpdatePassword from '../hooks/useUpdatePassword';
import { ActionFeedback } from '@/components/Feedback';
import { useAuth } from '@/hooks/useAuth';

export default function UpdatePassword() {
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { theme } = useTheme();
  const { logout } = useAuth();
  const { updatePassword, isLoading, reset, data, error } = useUpdatePassword();

  const passwordErrorMessage: string =
    'Your new password doesn’t meet the required strength. Please try again';

  const schema = yup.object().shape({
    oldPassword: yup.string().required(`Required`),
    password: yup
      .string()
      .required('Required')
      .test('strong password', passwordErrorMessage, (value) => passwordStrength(value)),
    confirmPassword: yup
      .string()
      .required('Required')
      .oneOf([yup.ref('password')], 'The passwords you’ve entered don’t match. Please try again'),
  });

  const {
    control,
    formState: { isValid, errors },
    handleSubmit,
    watch,
    reset: resetForm,
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
    shouldFocusError: true,
  });

  const password = watch('password');
  const oldPassword = watch('oldPassword');

  const samePassword = oldPassword && password && oldPassword === password;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ paddingVertical: 24, flex: 1, justifyContent: 'space-between' }}>
        <View>
          <HeaderNav title="Update Password" onBack={Navigation.goBack} />

          <View>
            <Text style={{ lineHeight: 20 }}>
              Provide a new password to update your existing password.
            </Text>

            <View style={{ gap: 24, marginTop: 32 }}>
              <Controller
                control={control}
                name="oldPassword"
                rules={{
                  required: true,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    value={value}
                    isPassword
                    placeholder="Enter current password"
                    label="Current password"
                    onChangeText={onChange}
                    onBlur={onBlur}
                    {...(errors?.oldPassword && { error: errors?.oldPassword })}
                  />
                )}
              />

              <View>
                <Controller
                  control={control}
                  name="password"
                  rules={{
                    required: true,
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      value={value}
                      isPassword
                      placeholder="Enter new password"
                      label="New password"
                      onChangeText={onChange}
                      onBlur={onBlur}
                      {...((errors?.password || samePassword) && {
                        error: errors?.password || {
                          message: 'Current and new password cannot be the same',
                        },
                      })}
                    />
                  )}
                />
                <View style={{ marginTop: 10 }}>
                  <PasswordValidator password={password} />
                </View>
              </View>

              <Controller
                control={control}
                name="confirmPassword"
                rules={{
                  required: true,
                }}
                render={({ field: { onChange, onBlur, value } }) => (
                  <TextInput
                    value={value}
                    isPassword
                    placeholder="Enter current password"
                    label="Confirm password"
                    onChangeText={onChange}
                    onBlur={onBlur}
                    {...(errors?.confirmPassword && { error: errors?.confirmPassword })}
                  />
                )}
              />
            </View>
          </View>
        </View>

        <Button
          loading={isLoading}
          disabled={!isValid || !!samePassword}
          text="Continue"
          onPress={handleSubmit((data) => {
            updatePassword({ newPassword: data.password, oldPassword: data.oldPassword });
          })}
        />

        <ActionFeedback
          isOpen={!!(data || error)}
          variant={data ? 'success' : 'error'}
          title={data ? 'Password Update Successful' : 'Password Update Failed'}
          description={
            data
              ? 'Your password has been successfully updated. Proceed to login'
              : error || 'Your password update failed, please try again'
          }
          continueBtnText={data ? 'Proceed' : 'Try again'}
          onContinue={() => {
            if (error) {
              reset();
              return resetForm();
            }

            logout();
          }}
        />
      </ScreenWrapper>
    </SafeAreaView>
  );
}
