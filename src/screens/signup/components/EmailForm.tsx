import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';

import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import TextInput from '@/components/Inputs/TextInput';
import Button from '@/components/Button';
import Text from '@/components/Text';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { OnboardingStackParamList } from '@/routes/OnboardingStack';

export default function EmailForm({ onSubmit }: { onSubmit: (data: { email: string }) => void }) {
  const navigation = useNavigation<NativeStackNavigationProp<OnboardingStackParamList>>();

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
              {...(errors?.email && { error: errors?.email })}
            />
          )}
        />
      </View>

      <Button text="Continue" disabled={!isValid} onPress={handleSubmit(onSubmit)} />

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
  );
}
