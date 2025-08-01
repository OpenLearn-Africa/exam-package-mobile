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
import { View, SafeAreaView, ScrollView, ActivityIndicator, Image } from 'react-native';
import PhoneInput from '@/components/Inputs/PhoneNumberInput';
import { useDebounce } from 'use-debounce';
import { formatMoney } from '@/utils/number';
import Button from '@/components/Button';
import SelectInput from '@/components/Inputs/Select';
import { useAuth } from '@/hooks/useAuth';
import SecurityCode from '@/components/SecurityCode';
import Confirm from './components/Confirm';
import { ElectricityProvider } from '@/models/payment';
import SelectListModal from './components/SelectListModal';
import TextInput from '@/components/Inputs/TextInput';
import Text from '@/components/Text';
import useListCableProviders from './hooks/useListCableProviders';
import useVerifyCableCustomer from './hooks/useVerifyCableCustomer';
import useBuyCable from './hooks/useBuyCable';
import useListCablePlans from './hooks/useListCablePlans';

export default function Cable() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();
  const { currentUser } = useAuth();
  const [isProvider, setIsProvider] = useState<boolean>(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const [isSubscriptionPlan, setIsSubscriptionPlan] = useState<boolean>(false);
  const { buyCable, isLoading, error, data, reset } = useBuyCable();
  const { cableProviders } = useListCableProviders();

  const {
    verifyCableCustomer,
    data: cableCustomer,
    isLoading: isLoadingVerify,
    error: errorVerify,
    reset: resetVerify,
  } = useVerifyCableCustomer();

  const bal = +currentUser.balance?.ngn_balance;

  const cableProvidersOption = cableProviders?.map((item: ElectricityProvider) => ({
    label: item.name,
    value: item.product,
    logo: item.logo,
  }));

  const schema = yup.object().shape({
    provider: yup.string().required(`Required`),
    smartCardNo: yup.string().required(`Required`),
    plan: yup.string().required(`Required`),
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
  const smartCardNo = watch('smartCardNo');
  const plan = watch('plan');
  const [debouncedSmartcardNo] = useDebounce(smartCardNo, 1000);

  const { cablePlans, error: cableErr } = useListCablePlans(provider); //'DStv'
  const cablePlansOption = cablePlans?.categories?.map((item) => ({
    label: item.name,
    value: item.code,
  }));

  const selectedProvider = cableProviders?.find((item) => item.product === provider);
  const selectedPlan = cablePlans?.categories?.find((item) => item.code === plan);

  const fAmount = +selectedPlan?.amount!;

  const details = {
    Provider: selectedProvider?.name,
    'Customer name': cableCustomer?.customer_name?.toLowerCase(),
    Amount: `₦${formatMoney(fAmount)}`,
    'Phone No': `+234${phone}`,
    'Balance after': `₦${formatMoney(bal - fAmount)}`,
  };

  useEffect(() => {
    if (debouncedSmartcardNo && provider) {
      verifyCableCustomer({
        product: provider,
        smartCardNo: debouncedSmartcardNo,
      });
    } else {
      resetVerify();
    }
  }, [debouncedSmartcardNo, provider]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ flex: 1, justifyContent: 'space-between', paddingVertical: 24 }}>
        <ScrollView>
          <HeaderNav title="Buy Cable Subscription" onBack={() => Navigation.goBack()} />

          <View style={{ gap: 24, paddingBottom: 32 }}>
            <Controller
              control={control}
              name="provider"
              render={({ field, fieldState }) => (
                <SelectInput
                  options={cableProvidersOption || []}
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
                name="smartCardNo"
                render={({ field, fieldState }) => (
                  <TextInput
                    label="Smartcard number"
                    placeholder="Enter smartcard number"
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
              {cableCustomer && (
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
                    {cableCustomer?.customer_name?.toLowerCase()}
                  </Text>
                </View>
              )}
            </View>

            {provider && smartCardNo && (
              <>
                <Controller
                  control={control}
                  name="plan"
                  render={({ field, fieldState }) => (
                    <SelectInput
                      options={cablePlansOption || []}
                      label="Packages"
                      placeholder="Select a package"
                      error={
                        fieldState.error || cableErr
                          ? fieldState.error || { message: cableErr! }
                          : undefined
                      }
                      onChange={field.onChange}
                      value={field.value}
                      onClick={() => {
                        setIsSubscriptionPlan(true);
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
              </>
            )}
          </View>
        </ScrollView>

        <Button
          text="Continue"
          disabled={!isValid || !cableCustomer}
          onPress={handleSubmit(() => {
            setIsConfirm(true);
          })}
        />
      </ScreenWrapper>

      <SelectListModal
        title="Select Cable Provider"
        visible={isProvider}
        searchPlaceholder="Search cable provider"
        onChange={(value) => {
          setIsProvider(false);
          setValue('provider', value.value, { shouldValidate: true });
        }}
        onClose={() => {
          setIsProvider(false);
        }}
        options={cableProvidersOption || []}
        value={provider}
        selectable
        noSearch
      />

      <SelectListModal
        title="Select Package"
        visible={isSubscriptionPlan}
        searchPlaceholder="Search package by name and price."
        onChange={(value) => {
          setIsSubscriptionPlan(false);
          setValue('plan', value.value, { shouldValidate: true });
        }}
        onClose={() => {
          setIsSubscriptionPlan(false);
        }}
        options={cablePlansOption || []}
      />

      <Confirm
        visible={isConfirm}
        details={details}
        amount={fAmount}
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
          buyCable({
            product: provider,
            smartCardNo: smartCardNo,
            customerName: cableCustomer?.customer_name!,
            code: plan,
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
            title: 'Cable Subscription purchase successful!',
            message: `Your cable subscription payment of ₦${formatMoney(fAmount)} was successful.`,
          },
        })}
        {...(error && {
          error: {
            title: 'Cable Subscription purchase failed!',
            message:
              error ||
              `Your cable subscription payment of ₦${formatMoney(fAmount)} failed to complete.`,
          },
        })}
      />
    </SafeAreaView>
  );
}
