import { TouchableOpacity, View } from 'react-native';
import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';

import ScreenWrapper from '@/styles/ScreenWrapper';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';
import TextInput from '@/components/Inputs/TextInput';
import Button from '@/components/Button';
import useRequestOtp from '@/hooks/useRequestOtp';

export default function SignUp() {
  const { theme } = useTheme();
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();
  const { requestOtp, isLoading, error } = useRequestOtp();

  const schema = yup.object().shape({
    email: yup
      .string()
      .required(`Required`)
      .email('Invalid email address')
      .matches(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, 'Invalid email address'),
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
    <ScreenWrapper
      style={{
        flex: 1,
        backgroundColor: theme.colors.background,
        paddingTop: 32,
        justifyContent: 'space-between',
      }}
    >
      <View>
        <Text weight={700} style={{ fontSize: 24, marginBottom: 16 }}>
          Create account
        </Text>

        <Text fontSize={14} weight={400}>
          Start selling & buying with ease
        </Text>

        <View style={{ marginTop: 30, gap: 24 }}>
          {/* <EmailForm
            onSubmit={() => {
              navigation.navigate('VerifyEmail');
            }}
          /> */}
          <View>
            <View style={{ marginBottom: 30 }}>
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
                    {...((errors?.email || error) && {
                      error: errors?.email || { message: error! },
                    })}
                  />
                )}
              />
            </View>

            <Button
              text="Continue"
              disabled={!isValid}
              loading={isLoading}
              onPress={handleSubmit((data) => {
                requestOtp(
                  {
                    purpose: 'CREATE_ACCOUNT',
                    user: data.email,
                    channel: 'email',
                  },
                  {
                    onSuccess() {
                      navigation.navigate('VerifyEmail', { email: data.email });
                    },
                  },
                );
              })}
            />

            <View style={{ marginTop: 0 }}>
              <Text
                style={{
                  marginTop: 16,
                }}
              >
                <Text color="mainText" textAlign="center" fontSize={12}>
                  Already have an account?
                </Text>
                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                  <Text color="primary" fontSize={13} style={{ marginBottom: -4 }}>
                    {' '}
                    Log in
                  </Text>
                </TouchableOpacity>
              </Text>
            </View>
          </View>
        </View>
      </View>
    </ScreenWrapper>
  );
}
