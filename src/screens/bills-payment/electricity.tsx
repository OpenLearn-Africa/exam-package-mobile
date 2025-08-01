import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';

import HeaderNav from '@/components/HeaderNav';
import { useTheme } from '@/contexts/ThemeContext';
import { DashboardStackParamList } from '@/routes/DashboardStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useEffect, useState } from 'react';
import {
  View,
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Image,
  TouchableOpacity,
} from 'react-native';
import PhoneInput from '@/components/Inputs/PhoneNumberInput';
import { useDebounce } from 'use-debounce';
import { formatMoney } from '@/utils/number';
import Button from '@/components/Button';
import SelectInput from '@/components/Inputs/Select';
import { useAuth } from '@/hooks/useAuth';
import SecurityCode from '@/components/SecurityCode';
import Confirm from './components/Confirm';
import { MeterType } from '@/api/payment/types';
import { ElectricityProvider } from '@/models/payment';
import useListElectricity from './hooks/useListElectricity';
import SelectListModal from './components/SelectListModal';
import TextInput from '@/components/Inputs/TextInput';
import useVerifyElectricityCustomer from './hooks/useVerifyElectricityCustomer';
import Text from '@/components/Text';
import useBuyElectricity from './hooks/useBuyElectricity';

export default function Electricity() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();
  const { currentUser } = useAuth();
  const [isProvider, setIsProvider] = useState<boolean>(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const { buyElectricity, isLoading, error, data, reset } = useBuyElectricity();
  const { electricity } = useListElectricity();
  const {
    verifyElectricityCustomer,
    data: electricityCustomer,
    isLoading: isLoadingVerify,
    error: errorVerify,
  } = useVerifyElectricityCustomer();

  const bal = +currentUser.balance?.ngn_balance;

  const electricityProviders = electricity?.map((item: ElectricityProvider) => ({
    label: item.name,
    value: item.product,
    logo: item.logo,
  }));

  const meterOptions = [
    {
      label: 'PREPAID',
      value: 'PREPAID',
    },
    {
      label: 'POSTPAID',
      value: 'POSTPAID',
    },
  ];

  const schema = yup.object().shape({
    provider: yup.string().required(`Required`),
    meterType: yup.string().required(`Required`),
    meterNumber: yup.string().required(`Required`),
    amount: yup
      .number()
      .typeError('Enter an amount')
      .required('Amount is required')
      .min(100, 'Minimum amount is ₦100')
      .max(bal, `Amount exceeds your available balance`),
    phoneNumber: yup
      .string()
      .min(10, 'Enter a valid phone number')
      .max(10, 'Enter a valid phone number')
      .required(`Required`),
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

  const provider = watch('provider');
  const phone = watch('phoneNumber');
  const meterType = watch('meterType');
  const meterNumber = watch('meterNumber');
  const amount = watch('amount');
  const [debouncedMeterNumber] = useDebounce(meterNumber, 1000);

  const selectedProvider = electricity?.find((item) => item.product === provider);

  const details = {
    Provider: selectedProvider?.name,
    'Customer name': electricityCustomer?.customer_name?.toLowerCase(),
    Amount: `₦${formatMoney(+amount!)}`,
    'Phone No': `+234${phone}`,
    'Balance after': `₦${formatMoney(bal - +amount!)}`,
  };

  useEffect(() => {
    if (meterType && debouncedMeterNumber && provider) {
      verifyElectricityCustomer({
        meterNo: debouncedMeterNumber,
        product: provider,
        meterType: meterType as MeterType,
      });
    }
  }, [meterType, debouncedMeterNumber, provider]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ flex: 1, justifyContent: 'space-between', paddingVertical: 24 }}>
        <ScrollView>
          <HeaderNav title="Buy Electricity" onBack={() => Navigation.goBack()} />

          <View style={{ gap: 24, paddingBottom: 32 }}>
            <Controller
              control={control}
              name="provider"
              render={({ field, fieldState }) => (
                <SelectInput
                  options={electricityProviders || []}
                  label="Provider"
                  placeholder="Select provider"
                  error={fieldState.error}
                  onChange={field.onChange}
                  value={field.value}
                  onClick={() => {
                    setIsProvider(true);
                  }}
                />
              )}
            />

            <View style={{ flexDirection: 'row', gap: 24, justifyContent: 'space-between' }}>
              {meterOptions.map((item) => (
                <TouchableOpacity
                  onPress={() => setValue('meterType', item.value, { shouldValidate: true })}
                  key={item.value}
                  style={{
                    height: 52,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 16,
                    flex: 1,
                    backgroundColor:
                      meterType === item.value ? theme.colors.primary : theme.colors.grey1,
                  }}
                >
                  <Text color={meterType === item.value ? 'background' : ''}>{item.label}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View>
              <Controller
                control={control}
                name="meterNumber"
                render={({ field, fieldState }) => (
                  <TextInput
                    label="Meter number"
                    placeholder="Enter meter number"
                    error={
                      fieldState.error || errorVerify
                        ? fieldState.error || {
                            message: errorVerify!,
                          }
                        : undefined
                    }
                    onChangeText={field.onChange}
                    value={field.value}
                    onBlur={field.onBlur}
                  />
                )}
              />
              {isLoadingVerify && (
                <View style={{ gap: 8, marginTop: 12, flexDirection: 'row', alignItems: 'center' }}>
                  <ActivityIndicator size={16} />
                  <Text fontSize={12}>Verifying customer...</Text>
                </View>
              )}
              {electricityCustomer && (
                <View
                  style={[
                    {
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 12,
                      borderRadius: 50,
                      marginTop: 12,
                      height: 50,
                      paddingHorizontal: 16,
                    },
                    {
                      backgroundColor: theme.colors.grey1,
                    },
                  ]}
                >
                  <Image
                    source={{ uri: selectedProvider?.logo }}
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: 40,
                      zIndex: 2,
                      borderWidth: 0.5,
                      borderColor: theme.colors.grey3,
                    }}
                  />
                  <Text
                    style={{ textTransform: 'capitalize', width: '100%' }}
                    weight={500}
                    fontSize={14}
                  >
                    {electricityCustomer?.customer_name?.toLowerCase()}
                  </Text>
                </View>
              )}
            </View>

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
          </View>
        </ScrollView>

        <Button
          text="Continue"
          disabled={!isValid || !electricityCustomer}
          onPress={handleSubmit(() => {
            setIsConfirm(true);
          })}
        />
      </ScreenWrapper>

      <SelectListModal
        title="Select Electricity Provider"
        visible={isProvider}
        searchPlaceholder="Search electricity provider"
        onChange={(value) => {
          setIsProvider(false);
          setValue('provider', value.value, { shouldValidate: true });
        }}
        onClose={() => {
          setIsProvider(false);
        }}
        options={electricityProviders || []}
      />

      <Confirm
        visible={isConfirm}
        details={details}
        amount={amount!}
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
          buyElectricity({
            product: provider,
            meterNo: meterNumber,
            customerName: electricityCustomer?.customer_name!,
            meterType: meterType as MeterType,
            amount,
            phoneNo: `0${phone}`,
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
            title: 'Electricity purchase successful!',
            message: `Your electricty bill payment of ₦${formatMoney(+amount)} was successful.`,
          },
        })}
        {...(error && {
          error: {
            title: 'Electricity purchase failed!',
            message:
              error ||
              `Your electricy bill payment of ₦${formatMoney(+amount)} failed to complete.`,
          },
        })}
      />
    </SafeAreaView>
  );
}
