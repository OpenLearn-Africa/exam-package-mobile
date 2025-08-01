import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import Button from '@/components/Button';
import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React from 'react';
import PhoneInput from '@/components/Inputs/PhoneNumberInput';
import { SafeAreaView, View, ScrollView } from 'react-native';
import TextInput from '@/components/Inputs/TextInput';
import { useAuth } from '@/hooks/useAuth';
import { capitalizeFirstLetter } from '@/utils/capitalizeFirstLetter';

export default function UpdateProfile() {
  const { theme } = useTheme();
  const { currentUser } = useAuth();

  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();

  const schema = yup.object().shape({
    firstname: yup.string().required(`Required`),
    lastname: yup.string().required(`Required`),
    username: yup.string().required(`Required`),
    middlename: yup.string().optional(),
    email: yup.string().required(),
    phone: yup.string().required(),
  });

  const {
    control,
    formState: { isValid, errors },
  } = useForm({
    values: {
      firstname: currentUser.firstname ? capitalizeFirstLetter(currentUser.firstname) : '',
      lastname: currentUser.lastname ? capitalizeFirstLetter(currentUser.lastname) : '',
      username: currentUser.username ? capitalizeFirstLetter(currentUser.username) : '',
      middlename: currentUser.middlename ? capitalizeFirstLetter(currentUser.middlename) : '',
      email: currentUser.email ?? '',
      phone: currentUser.phone ? currentUser?.phone?.slice(-10) : '',
    },
    mode: 'onTouched',
    resolver: yupResolver(schema),
    shouldFocusError: true,
  });

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <ScreenWrapper style={{ flex: 1, paddingVertical: 24, justifyContent: 'space-between' }}>
          <View>
            <HeaderNav onBack={Navigation.goBack} title={`Update Profile`} />

            <View>
              <Text fontSize={24} weight={600}>
                Update Profile
              </Text>

              <Text color="secondaryText" style={{ marginTop: 16 }}>
                You can update your account information
              </Text>
              <View style={{ gap: 24, marginTop: 30 }}>
                <Controller
                  control={control}
                  name="firstname"
                  rules={{
                    required: true,
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      value={value}
                      disabled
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
                  name="middlename"
                  rules={{
                    required: true,
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      disabled
                      value={value}
                      placeholder="Enter your middle name"
                      label="Middle name"
                      onChangeText={onChange}
                      onBlur={onBlur}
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
                      disabled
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
                  name="email"
                  rules={{
                    required: true,
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      disabled
                      value={value}
                      placeholder="Enter email address"
                      label="Email address"
                      onChangeText={onChange}
                      onBlur={onBlur}
                      {...(errors?.username && { error: errors?.username })}
                    />
                  )}
                />

                <Controller
                  control={control}
                  name="phone"
                  rules={{
                    required: true,
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <PhoneInput
                      disabled
                      value={value}
                      placeholder="Enter your phone number"
                      label="Phone number"
                      onChangeText={onChange}
                      onBlur={onBlur}
                      {...(errors?.phone && { error: errors?.phone })}
                    />
                  )}
                />
              </View>
            </View>

            <Button disabled={!isValid || !!currentUser} text="Continue" />
          </View>
        </ScreenWrapper>
      </SafeAreaView>
    </ScrollView>
  );
}
