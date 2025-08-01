import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';

import HeaderNav from '@/components/HeaderNav';
import { useTheme } from '@/contexts/ThemeContext';
import { DashboardStackParamList } from '@/routes/DashboardStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { View, SafeAreaView, ScrollView, ActivityIndicator, Image } from 'react-native';
import PhoneInput from '@/components/Inputs/PhoneNumberInput';
import { useDebounce } from 'use-debounce';
import { formatMoney } from '@/utils/number';
import Button from '@/components/Button';
import SelectInput from '@/components/Inputs/Select';
import { useAuth } from '@/hooks/useAuth';
import SecurityCode from '@/components/SecurityCode';
import Confirm from './components/Confirm';
import SelectListModal from './components/SelectListModal';
import TextInput from '@/components/Inputs/TextInput';
import Text from '@/components/Text';
import useListBettingProviders from './hooks/useListBettingProviders';
import useVerifyBettingCustomer from './hooks/useVerifyBettingCustomer';
import useBuyBetting from './hooks/useBuyBetting';

export default function Betting() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();
  const { currentUser } = useAuth();
  const [isProvider, setIsProvider] = useState<boolean>(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const { buyBetting, isLoading, error, data, reset } = useBuyBetting();
  const { bettingProviders } = useListBettingProviders();

  const bal = +currentUser.balance?.ngn_balance;

  const bettingProvidersOptions = bettingProviders?.map((item) => ({
    label: item.name,
    value: item.product,
    logo: item.logo,
  }));

  const schema = yup.object().shape({
    provider: yup.string().required(`Required`),
    customerId: yup.string().required(`Required`),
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
  const customerId = watch('customerId');
  const amount = watch('amount');
  const [debouncedCustomerId] = useDebounce(customerId, 1000);

  const {
    bettingCustomer,
    isLoading: isLoadingVerify,
    error: errorVerify,
  } = useVerifyBettingCustomer({
    customerId: debouncedCustomerId,
    product: provider,
  });

  const selectedProvider = bettingProviders?.find((item) => item.product === provider);

  const details = {
    Provider: selectedProvider?.name,
    Customer: bettingCustomer?.profile?.first_name?.toLowerCase(),
    Amount: `₦${formatMoney(+amount!)}`,
    'Phone No': `0${phone}`,
    'Balance after': `₦${formatMoney(bal - +amount!)}`,
  };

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
                  options={bettingProvidersOptions || []}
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

            <View>
              <Controller
                control={control}
                name="customerId"
                render={({ field, fieldState }) => (
                  <TextInput
                    label="Customer ID"
                    placeholder="Enter customer ID"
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
              {bettingCustomer && (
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
                    {(
                      bettingCustomer?.profile?.username ||
                      bettingCustomer?.profile?.first_name ||
                      bettingCustomer?.profile?.surname
                    )?.toLowerCase()}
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
          disabled={!isValid || !bettingCustomer}
          onPress={handleSubmit(() => {
            setIsConfirm(true);
          })}
        />
      </ScreenWrapper>

      <SelectListModal
        title="Select Betting Provider"
        visible={isProvider}
        searchPlaceholder="Search betting provider"
        onChange={(value) => {
          setIsProvider(false);
          setValue('provider', value.value, { shouldValidate: true });
        }}
        onClose={() => {
          setIsProvider(false);
        }}
        options={bettingProvidersOptions || []}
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
          buyBetting({
            product: provider,
            customerId,
            phoneNo: `0${phone}`,
            amount,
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
            title: 'Account funding successful!',
            message: `Your ${provider} account funding of ₦${formatMoney(+amount)} to ${customerId} was successful.`,
          },
        })}
        {...(error && {
          error: {
            title: 'Account funding failed!',
            message:
              error ||
              `Your  ${provider} account funding of ₦${formatMoney(+amount)} failed to complete.`,
          },
        })}
      />
    </SafeAreaView>
  );
}
