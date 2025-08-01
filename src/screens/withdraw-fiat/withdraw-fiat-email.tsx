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
import { View, SafeAreaView, ActivityIndicator, StyleSheet, Image } from 'react-native';
import TextInput from '@/components/Inputs/TextInput';
import BankIcon from '@/assets/icons/bank.svg';

import Button from '@/components/Button';
import BankListModal from './components/BankListModal';
import Text from '@/components/Text';
import useValidateAccount from './hooks/useValidateAccount';
import useSuggestBank from './hooks/useSuggestBank';
import { Bank } from '@/models/payment';

export default function WithdrawFiatEmail() {
  const { theme } = useTheme();
  const Navigation = useNavigation<NativeStackNavigationProp<DashboardStackParamList>>();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const { validateAccount, isLoading, error, data, reset } = useValidateAccount();

  const schema = yup.object().shape({
    accountNumber: yup.string().length(10, 'Enter a valid account number').required(),
    bank: yup
      .object({
        bank_name: yup.string().required(),
        bank_code: yup.string().required(),
        bank_type: yup.string().required(),
        ussd_code: yup.string().nullable(),
        ussd_transfer_code: yup.string().nullable(),
        bank_logo: yup.string().required(),
        country_code: yup.string().required(),
        currency_code: yup.string().required(),
      })
      .required('Bank is required'),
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

  const accountNo = watch('accountNumber');
  const bank = watch('bank');

  const { bank: bnk } = useSuggestBank(accountNo);

  console.log(data);

  return (
    <SafeAreaView
      style={[
        styles.safeArea,
        {
          backgroundColor: theme.colors.background,
        },
      ]}
    >
      <ScreenWrapper style={styles.screenWrapper}>
        <View>
          <HeaderNav title="Enter bank details" onBack={Navigation.goBack} />

          <View style={{ gap: 24 }}>
            <View>
              <Controller
                control={control}
                name="accountNumber"
                render={({ field }) => (
                  <TextInput
                    label="Email address"
                    placeholder="Enter account number"
                    inputMode="numeric"
                    keyboardType="number-pad"
                    value={field.value}
                    onChangeText={(event) => {
                      if (event?.length <= 10) {
                        field.onChange(event);
                        if (data?.account_name) {
                          reset();
                        }
                      }
                      if (event?.length === 10) {
                        setIsModalVisible(true);
                      }
                    }}
                    {...(error && {
                      error: errors?.accountNumber || { message: error },
                    })}
                  />
                )}
              />

              {bnk?.suggested_banks && (
                <View style={{ marginTop: 12 }}>
                  <Text fontSize={12}>We found these possible banks for your account number</Text>

                  <View></View>
                </View>
              )}
              {isLoading && (
                <View style={styles.accountValidation}>
                  <ActivityIndicator color={theme.colors.secondaryText} />
                  <Text fontSize={12} color="secondaryText">
                    Validating account details...
                  </Text>
                </View>
              )}
            </View>

            {data && (
              <View
                style={[
                  styles.bankContainer,
                  {
                    backgroundColor: theme.colors.grey1,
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
                    {data?.account_name?.toLowerCase()}
                  </Text>

                  <Text
                    style={{ textTransform: 'capitalize', width: '100%' }}
                    fontSize={12}
                    color="secondaryText"
                  >
                    {data?.bank_name?.toLowerCase()}
                  </Text>
                </View>
              </View>
            )}
          </View>
        </View>

        <Button
          disabled={!isValid && !!data?.account_name}
          text="Continue"
          onPress={handleSubmit((params) => {
            Navigation.navigate('Amount', {
              bank: params.bank as Bank,
              accountDetails: data!,
            });
          })}
        />
      </ScreenWrapper>

      <BankListModal
        suggesstion={bnk?.suggested_banks!}
        isModalVisible={isModalVisible}
        onClose={() => {
          setIsModalVisible(false);
        }}
        onContinue={(selected) => {
          setValue('bank', selected, { shouldValidate: true });
          setIsModalVisible(false);
          validateAccount({
            accountNo: accountNo,
            bankCode: selected.bank_code,
          });
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  screenWrapper: {
    flex: 1,
    paddingVertical: 24,
    justifyContent: 'space-between',
  },
  accountValidation: {
    marginTop: 12,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  bankContainer: {
    borderRadius: 50,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bankIconWrapper: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
  },
});
