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
import { View, SafeAreaView, ScrollView } from 'react-native';
import PhoneInput from '@/components/Inputs/PhoneNumberInput';
import { formatMoney } from '@/utils/number';
import Button from '@/components/Button';
import SelectInput from '@/components/Inputs/Select';
import { useAuth } from '@/hooks/useAuth';
import { capitalizeFirstLetter } from '@/utils/capitalizeFirstLetter';
import SecurityCode from '@/components/SecurityCode';
import Confirm from './components/Confirm';
import MobileNetworks from './components/MobileNetworks';
import { NetworkTypes } from '@/api/payment/types';
import { DataPlan, NetworkProvider } from '@/models/payment';
import useListMobileProviders from './hooks/useListMobileProviders';
import MobilePlansModal from './components/MobilePlansModal';
import useBuyDataPlan from './hooks/useBuyDataPlan';

export default function MobileData() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();
  const { currentUser } = useAuth();
  const [isNetwork, setIsNetwork] = useState<boolean>(false);
  const [isDataPlans, setIsDataPlans] = useState<boolean>(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const { buyDataPlan, isLoading, error, data, reset } = useBuyDataPlan();
  const { mobileProviders } = useListMobileProviders();
  const [selectedPlan, setSelectedPlan] = useState<DataPlan>();

  const bal = +currentUser.balance?.ngn_balance;

  const schema = yup.object().shape({
    phoneNumber: yup.string().min(10).max(10).required(`Required`),
    network: yup.string().required(`Required`),
    dataPlan: yup.string().required(`Required`),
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
  const phone = watch('phoneNumber');

  // ALWAYS LEAVE OUTSIDE SELECT NETWORK MODAL
  const networkOptions = mobileProviders?.map((item: NetworkProvider) => ({
    label: item.shortCode,
    value: item.product,
    logo: item.logo,
  }));

  const details = {
    'Phone No': `+234${phone}`,
    Network: network,
    Plan: selectedPlan?.name,
    Amount: `₦${formatMoney(+selectedPlan?.amount!)}`,
    'Balance after': `₦${formatMoney(bal - +selectedPlan?.amount!)}`,
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScreenWrapper style={{ flex: 1, justifyContent: 'space-between', paddingVertical: 24 }}>
        <ScrollView>
          <HeaderNav title="Buy Mobile Data" onBack={() => Navigation.goBack()} />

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

            {network && (
              <>
                <Controller
                  control={control}
                  name="dataPlan"
                  render={({ field, fieldState }) => (
                    <SelectInput
                      options={networkOptions || []}
                      label="Data plan"
                      placeholder="Select data plan"
                      error={fieldState.error}
                      onChange={field.onChange}
                      value={
                        field.value ? capitalizeFirstLetter(String(field.value)?.toLowerCase()) : ''
                      }
                      onClick={() => {
                        setIsDataPlans(true);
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

      <MobilePlansModal
        network={network as NetworkTypes}
        visible={isDataPlans}
        onChange={(value) => {
          setIsDataPlans(false);
          setValue('dataPlan', value.name, { shouldValidate: true });
          setSelectedPlan(value);
        }}
        onClose={() => {
          setIsDataPlans(false);
        }}
      />

      <Confirm
        visible={isConfirm}
        details={details}
        amount={selectedPlan?.amount!}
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
          if (selectedPlan) {
            buyDataPlan({
              product: network as NetworkTypes,
              code: selectedPlan?.code,
              phoneNo: `234${phone}`,
              isPorted: false,
              txnPin: pin.value,
            });
          }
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
            title: 'Data purchase successful!',
            message: `You have successfully purchased ${selectedPlan?.name} for 0${phone}.`,
          },
        })}
        {...(error && {
          error: {
            title: 'Data purchase failed!',
            message:
              error ||
              `Your data purchase of ₦${formatMoney(selectedPlan?.amount!)} failed to complete.`,
          },
        })}
      />
    </SafeAreaView>
  );
}
