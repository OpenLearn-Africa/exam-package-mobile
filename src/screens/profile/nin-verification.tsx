import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import HeaderNav from '@/components/HeaderNav';
import TextInput from '@/components/Inputs/TextInput';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import { SafeAreaView, View } from 'react-native';
import Button from '@/components/Button';
import DatePicker from '@/components/Inputs/DatePicker';
import useUserKyc from './hooks/useUserKyc';
import dayjs from 'dayjs';
import { Error, Success } from '@/components/Icons';
import CustomModal from '@/components/CustomModal';

export default function NinVerification() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { userKyc, isLoading, data, error, reset } = useUserKyc();

  const schema = yup.object().shape({
    identityNumber: yup
      .string()
      .required('Required')
      .transform((value) => value.trim()) // Trims whitespace
      .length(11, `Please enter a valid ${'NIN'}`)
      .required(),
    dob: yup.date().required('Required'),
  });

  const {
    control,
    formState: { isValid, errors },
    handleSubmit,
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
    shouldFocusError: true,
  });

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ flex: 1, paddingVertical: 24, justifyContent: 'space-between' }}>
        <View>
          <HeaderNav onBack={Navigation.goBack} title={`NIN Verification`} />

          <Text color="mainText" style={{ lineHeight: 20 }}>
            Please provide your 11 digit National Identification Number
          </Text>

          <View style={{ marginTop: 32, gap: 24 }}>
            <Controller
              control={control}
              name="identityNumber"
              rules={{
                required: true,
              }}
              render={({ field: { onChange, onBlur, value } }) => (
                <TextInput
                  isNumeric
                  value={value}
                  placeholder="Enter your NIN"
                  label="National Identification Number"
                  onChangeText={onChange}
                  onBlur={onBlur}
                  {...(errors?.identityNumber && {
                    error: errors?.identityNumber,
                  })}
                />
              )}
            />
          </View>

          <View style={{ marginTop: 32, gap: 24 }}>
            <Controller
              control={control}
              name="dob"
              rules={{
                required: true,
              }}
              render={({ field: { onChange, value } }) => (
                <DatePicker
                  placeholder="Select date of birth"
                  label="Date of birth"
                  value={value}
                  onChange={onChange}
                  {...(errors?.dob && {
                    error: errors?.dob,
                  })}
                />
              )}
            />
          </View>
        </View>

        <Button
          text="Continue"
          loading={isLoading}
          disabled={!isValid}
          onPress={handleSubmit((data) => {
            userKyc({
              type: 'NIN',
              typeNo: data.identityNumber,
              dob: dayjs(data.dob).format('YYYY-MM-DD'),
            });
          })}
        />
      </ScreenWrapper>

      <CustomModal visible={!!(data || error)} onClose={() => {}}>
        <View style={{ gap: 24 }}>
          {data ? <Success /> : <Error />}

          <View>
            <Text textAlign="center" weight={600} fontSize={20}>
              Verification {data ? 'Successful' : 'Unsuccessful'}
            </Text>
            <Text color="darkGrey" textAlign="center" style={{ lineHeight: 20, marginTop: 8 }}>
              Your NIN{' '}
              {data
                ? 'verfication was successful'
                : error || 'verification was unsuccessful, please try again'}
            </Text>
          </View>
          <Button
            text={data ? 'Continue' : 'Try again'}
            onPress={() => {
              reset();

              if (data) {
                Navigation.goBack();
              }
            }}
          />
        </View>
      </CustomModal>
    </SafeAreaView>
  );
}
