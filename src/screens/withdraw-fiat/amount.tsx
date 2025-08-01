import { yupResolver } from '@hookform/resolvers/yup';
import { Controller, useForm } from 'react-hook-form';
import * as yup from 'yup';
import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { DashboardStackParamList } from '@/routes/DashboardStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import BankIcon from '@/assets/icons/bank.svg';
import React, { useState } from 'react';
import { Image, SafeAreaView, StyleSheet, View } from 'react-native';
import TextInput from '@/components/Inputs/TextInput';
import Button from '@/components/Button';
import { useAuth } from '@/hooks/useAuth';
import { formatMoney } from '@/utils/number';
import Confirm from './components/Confirm';
import SecurityCode from '@/components/SecurityCode';
import { Bank } from '@/models/payment';
import { ValidateAccountResponse } from '@/api/payment/types';
import useTransferFund from './hooks/useTransferFund';

export default function Amount() {
  const { theme } = useTheme();
  const { currentUser } = useAuth();
  const [isConfirm, setIsConfirm] = useState(false);
  const [isCode, setIsCode] = useState(false);
  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();
  const route = useRoute();
  const { bank, accountDetails } = route?.params as {
    bank: Bank;
    accountDetails: ValidateAccountResponse;
  };
  const { transferFund, isLoading, error, data, reset } = useTransferFund();

  const fee = 100;

  const schema = yup.object().shape({
    amount: yup
      .number()
      .typeError('Amount must be a number')
      .required('Amount is required')
      .min(100, 'Minimum amount is NGN100')
      .max(
        currentUser.balance?.ngn_balance ? +currentUser.balance?.ngn_balance : 0,
        `Amount cannot exceed your available balance`,
      ),
  });

  const {
    handleSubmit,
    control,
    formState: { isValid },
    watch,
  } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema),
    shouldFocusError: true,
  });

  const amount = watch('amount');

  const details = {
    Amount: `₦${formatMoney(+amount)}`,
    Fee: `₦${formatMoney(fee)}`,
    'Account number': accountDetails?.account_no,
    'Account name': accountDetails?.account_name?.toLowerCase(),
    'Bank name': bank?.bank_name?.toLowerCase(),
    'Balance after': `₦${formatMoney(+currentUser.balance?.ngn_balance - amount - fee)}`,
  };

  return (
    <>
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <ScreenWrapper style={{ flex: 1, justifyContent: 'space-between', paddingVertical: 24 }}>
          <View>
            <HeaderNav title="Transfer to Bank" onBack={Navigation.goBack} />

            <View style={{ gap: 24 }}>
              <View
                style={[
                  styles.bankContainer,
                  {
                    backgroundColor: theme.colors.grey4,
                  },
                ]}
              >
                <View
                  style={[
                    styles.bankIconWrapper,
                    {
                      backgroundColor: theme.colors.grey1,
                    },
                  ]}
                >
                  {bank?.bank_logo ? (
                    <Image
                      source={{ uri: bank?.bank_logo }}
                      style={{ width: 40, height: 40, borderRadius: 30, zIndex: 2 }}
                      resizeMode="contain"
                    />
                  ) : (
                    <BankIcon />
                  )}
                </View>
                <View>
                  <Text
                    style={{ textTransform: 'capitalize', width: '100%' }}
                    weight={600}
                    fontSize={16}
                  >
                    {accountDetails?.account_name?.toLowerCase()}
                  </Text>

                  <Text
                    style={{ textTransform: 'capitalize', width: '100%' }}
                    fontSize={12}
                    color="secondaryText"
                  >
                    {bank?.bank_name?.toLowerCase()}
                  </Text>
                </View>
              </View>

              <View>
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
                    marginTop: 6,
                    flexDirection: 'row',
                    gap: 12,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Text fontSize={12} color="primary">
                    Available balance
                  </Text>

                  <Text weight={600} fontSize={12}>
                    NGN {formatMoney(+currentUser?.balance?.ngn_balance)}
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <Button
            disabled={!isValid}
            text="Continue"
            onPress={handleSubmit(() => {
              setIsConfirm(true);
            })}
          />
        </ScreenWrapper>
      </SafeAreaView>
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
          transferFund({
            accountNo: accountDetails?.account_no,
            bankCode: bank?.bank_code,
            amount: amount ? +amount : 0,
            txnPin: pin.value,
          });
        }}
        onBack={() => {
          setIsCode(false);
        }}
        onContinue={() => {
          setIsCode(false);
          if (error) {
            reset();
            return;
          }

          Navigation.navigate('Dashboard');
        }}
        {...(data && {
          success: {
            title: 'Successfully sent!',
            message: `You have successfully sent NGN${formatMoney(+amount)} to ${accountDetails?.account_name}'s ${bank?.bank_name} account.`,
          },
        })}
        {...(error && {
          error: {
            title: 'Transfer failed!',
            message:
              error ||
              `You transfer of NGN${formatMoney(amount)} to ${accountDetails?.account_name?.toLowerCase()} could not be completed.`,
          },
        })}
      />
    </>
  );
}

const styles = StyleSheet.create({
  bankIconWrapper: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
  },
  bankContainer: {
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
});
