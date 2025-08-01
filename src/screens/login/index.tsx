import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import ScreenWrapper from '@/styles/ScreenWrapper';
import Text from '@/components/Text';
import TextInput from '@/components/Inputs/TextInput';
import Button from '@/components/Button';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';
import useLoginUser from './hooks/useLoginUser';
import { useEffect } from 'react';

export default function Login() {
  const Navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { loginUser, error, isLoading } = useLoginUser();

  const schema = yup.object().shape({
    email: yup
      .string()
      .required('Required')
      .email('Invalid email address')
      .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Invalid email address'),
    password: yup.string().required(),
  });

  const {
    handleSubmit,
    control,
    formState: { isValid, errors },
  } = useForm({
    values: { email: 'webmaster@myecng.com', password: 'Secure123#' },
    mode: 'onTouched',
    resolver: yupResolver(schema),
    shouldFocusError: true,
  });

  useEffect(() => {}, []);

  return (
    <ScreenWrapper style={styles.container}>
      <View style={{ marginBottom: 32 }}>
        <Text weight={700} fontSize={24}>
          Login
        </Text>
        <Text style={{ marginTop: 16 }}>Sign in to your account</Text>

        <View style={styles.form}>
          <Controller
            control={control}
            name="email"
            rules={{
              required: true,
            }}
            render={({ field: { onChange, onBlur, value } }) => (
              <TextInput
                value={value}
                placeholder="Enter your email"
                label="Email address"
                onChangeText={onChange}
                onBlur={onBlur}
                {...(errors?.email && { error: errors?.email })}
              />
            )}
          />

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
                {...((errors?.password || error) && {
                  error: errors?.password || { message: error! },
                })}
              />
            )}
          />
        </View>
        <TouchableOpacity onPress={() => Navigation.navigate('ForgotPassword')}>
          <Text color="primary" style={[styles.forgotPasswordText]}>
            Forgot password?
          </Text>
        </TouchableOpacity>
      </View>

      <View>
        <Button
          text="Login"
          loading={isLoading}
          disabled={!isValid}
          onPress={handleSubmit(async (data) => {
            loginUser(
              {
                userInfo: data.email,
                accessCode: false,
                password: data.password,
                source: 'APP',
                fcmToken: '6789098767876',
              },
              {
                onSuccess(response) {
                  if (!response.data?.data?.user.is_phone_verified) {
                    Navigation.navigate('PhoneNumber');
                    return;
                  }

                  if (!response.data?.data?.user.access_code) {
                    Navigation.navigate('CreateAccessCode');
                    return;
                  }
                },
              },
            );
          })}
        />
        <Text
          style={{
            marginTop: 16,
          }}
        >
          <Text color="mainText" textAlign="center" style={styles.accountText}>
            Don’t have an account?{' '}
          </Text>
          <TouchableOpacity onPress={() => Navigation.navigate('SignUp')}>
            <Text color="primary" fontSize={13} style={{ marginBottom: -4 }}>
              Sign Up
            </Text>
          </TouchableOpacity>
        </Text>
      </View>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  container: { paddingTop: 32, flex: 1 },
  form: { marginTop: 40, gap: 24 },
  forgotPasswordText: { marginTop: 16, fontSize: 12 },
  accountText: {
    fontSize: 12,
    marginTop: 10,
  },
});
