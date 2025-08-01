import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';

import Text from '@/components/Text';
import React from 'react';
import { View } from 'react-native';
import TextInput from '@/components/Inputs/TextInput';
import Button from '@/components/Button';

export default function EmailForm({ onSubmit }: { onSubmit: (data: { email: string }) => void }) {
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
      <Text style={{ marginTop: 16 }}>Please provide your email address</Text>

      <View style={{ marginTop: 30, marginBottom: 40 }}>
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
    </View>
  );
}
