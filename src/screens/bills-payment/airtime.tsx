import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';

import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { DashboardStackParamList } from '@/routes/DashboardStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { View, SafeAreaView, TouchableOpacity } from 'react-native';
import PhoneInput from '@/components/Inputs/PhoneNumberInput';
import TextInput from '@/components/Inputs/TextInput';
import { formatMoney } from '@/utils/number';
import Button from '@/components/Button';
import SelectInput from '@/components/Inputs/Select';
import { useAuth } from '@/hooks/useAuth';
import { capitalizeFirstLetter } from '@/utils/capitalizeFirstLetter';
import SecurityCode from '@/components/SecurityCode';
import Confirm from './components/Confirm';
import useBuyAirtime from './hooks/useBuyAirtime';
import MobileNetworks from './components/MobileNetworks';
import { NetworkTypes } from '@/api/payment/types';
import { NetworkProvider } from '@/models/payment';
import useListMobileProviders from './hooks/useListMobileProviders';

export default function Airtime() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();
  const { currentUser } = useAuth();
  const [isNetwork, setIsNetwork] = useState<boolean>(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const { isLoading, buyAirtime, error, data, reset } = useBuyAirtime();
  const { mobileProviders } = useListMobileProviders();

  const maxValue = 20000;
  const bal = +currentUser.balance?.ngn_balance;

  const isGreater = bal > maxValue;

  const max = isGreater ? maxValue : bal;

  const schema = yup.object().shape({
    phoneNumber: yup
      .string()
      .min(10, 'Enter a valid phone number')
      .max(10, 'Enter a valid phone number')
      .required(`Required`),
    amount: yup
      .number()
      .typeError('Enter an amount')
      .required('Amount is required')
      .min(100, 'Minimum amount is ₦100')
      .max(
        max,
        isGreater
          ? `Maximum amount is ₦${maxValue}`
          : `Amount cannot exceed your available balance`,
      ),
    network: yup.string().required(`Required`),
  });

  const {
    handleSubmit,
    control,
    formState: { isValid, errors },
    setValue,
    watch,
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
    shouldFocusError: true,
  });

  const network = watch('network');
  const amount = watch('amount');
  const phone = watch('phoneNumber');

  const suggesstions = [100, 200, 500, 1000, 2000, 5000];

  const networkOptions = mobileProviders?.map((item: NetworkProvider) => ({
    label: item.product,
    value: item.shortCode,
    logo: item.logo,
  }));

  const details = {
    'Phone No': `+234${phone}`,
    Network: network,
    Amount: `₦${formatMoney(+amount)}`,
    'Balance after': `₦${formatMoney(bal - amount)}`,
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ flex: 1, justifyContent: 'space-between', paddingVertical: 24 }}>
        <View>
          <HeaderNav title="Buy Airtime" onBack={() => Navigation.goBack()} />

          <View style={{ gap: 24 }}>
            <Controller
              control={control}
              name="network"
              render={({ field, fieldState }) => (
                <SelectInput
                  options={networkOptions || []}
                  label="Network"
                  placeholder="Select network"
                  error={fieldState.error}
                  onChange={field.onChange}
                  value={
                    field.value ? capitalizeFirstLetter(String(field.value)?.toLowerCase()) : ''
                  }
                  onClick={() => {
                    setIsNetwork(true);
                  }}
                />
              )}
            />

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

            <Controller
              control={control}
              name="amount"
              render={({ field, fieldState }) => (
                <TextInput
                  isNumeric
                  label="Enter amount"
                  placeholder="Enter amount"
                  inputMode="numeric"
                  prefix="₦"
                  error={fieldState.error}
                  keyboardType="number-pad"
                  onChangeText={field.onChange}
                  value={field.value ? String(field.value) : ''}
                />
              )}
            />

            <View
              style={{
                flexDirection: 'row',
                flexWrap: 'wrap',
                rowGap: 12,
                justifyContent: 'space-between',
              }}
            >
              {suggesstions.map((item) => (
                <TouchableOpacity
                  key={item}
                  onPress={() => {
                    setValue('amount', item, { shouldValidate: true });
                  }}
                  style={{
                    width: '31%',
                    borderRadius: 16,
                    backgroundColor: amount === item ? theme.colors.primary : theme.colors.grey4,
                    height: 90,
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Text weight={500} fontSize={15} color={amount === item ? 'background' : ''}>
                    ₦ {formatMoney(item)}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        <Button
          text="Continue"
          disabled={!isValid}
          onPress={handleSubmit(() => {
            setIsConfirm(true);
          })}
        />
      </ScreenWrapper>

      <MobileNetworks
        visible={isNetwork}
        onChange={(value) => {
          setValue('network', value, { shouldValidate: true });
          setIsNetwork(false);
        }}
        value={network}
        options={networkOptions || []}
      />

      <Confirm
        visible={isConfirm}
        details={details}
        amount={amount}
        onContinue={() => {
          setIsConfirm(false);
          setIsCode(true);
        }}
        onClose={() => {
          setIsConfirm(false);
        }}
      />

      <SecurityCode
        show={isCode}
        loading={isLoading}
        onPinComplete={(pin) => {
          buyAirtime({
            product: network as NetworkTypes,
            phoneNumber: `0${phone}`,
            amount: amount,
            isPorted: false,
            txnPin: pin.value,
          });
        }}
        onBack={() => {
          setIsCode(false);
        }}
        onContinue={() => {
          setIsCode(false);
          setIsConfirm(false);
          reset();

          if (data) {
            Navigation.navigate('Dashboard');
            return;
          }
        }}
        {...(data && {
          success: {
            title: 'Airtime purchase successful!',
            message: `You have successfully recharged airtime worth ₦${formatMoney(+amount)} to 0${phone}.`,
          },
        })}
        {...(error && {
          error: {
            title: 'Airtime purchase failed!',
            message:
              error || `Your airtime recharge of ₦${formatMoney(amount)} failed to complete.`,
          },
        })}
      />
    </SafeAreaView>
  );
}
