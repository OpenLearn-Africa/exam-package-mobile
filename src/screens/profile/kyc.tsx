import { View, SafeAreaView, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import HeaderNav from '@/components/HeaderNav';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import { useTheme } from '@/contexts/ThemeContext';
import Text from '@/components/Text';
import {
  Check,
  ChevronRight,
  CirclePlus,
  Hash,
  Mail,
  MinusCircle,
  Phone,
  Smile,
  Ellipsis,
  ListCollapse,
  File,
  UserCircle,
} from 'lucide-react-native';
import { useState } from 'react';
import useGetUserKycInfo from '@/hooks/useGetUserKycInfo';

export default function Kyc() {
  const { theme } = useTheme();
  const [active, setActive] = useState<string>('');
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { requirements } = useGetUserKycInfo();

  const kycList = [
    {
      title: 'ACCOUNT',
      icon: <UserCircle color={theme.colors.mainText} width={24} height={24} />,
      action: () => setActive('BASIC KYC'),
    },
    {
      title: 'BASIC KYC',
      icon: <ListCollapse color={theme.colors.mainText} width={24} height={24} />,
      action: () => setActive('BASIC KYC'),
    },
    // {
    //   title: 'DOCUMENTS',
    //   icon: <File color={theme.colors.mainText} width={24} height={24} />,
    // },
    {
      title: 'OTHERS',
      icon: <Ellipsis color={theme.colors.mainText} width={24} height={24} />,
    },
  ];

  const kycItem = {
    ACCOUNT: [
      {
        title: 'Email Address',
        icon: <Mail color={theme.colors.mainText} width={18} height={18} />,
        status: 1,
        action: () => {},
      },
      {
        title: 'Phone Number',
        icon: <Phone color={theme.colors.mainText} width={18} height={18} />,
        status: 1,
        action: () => {},
      },
    ],
    'BASIC KYC': [
      {
        title: 'BVN',
        icon: <Hash color={theme.colors.mainText} width={18} height={18} />,
        status: requirements.bvn,
        action: () => {
          Navigation.navigate('BvnVerification');
        },
      },
      {
        title: 'NIN',
        icon: <Hash color={theme.colors.mainText} width={18} height={18} />,
        status: requirements.nin,
        action: () => {
          Navigation.navigate('NinVerification');
        },
      },
    ],

    OTHERS: [
      {
        title: 'Face Verification',
        icon: <Smile color={theme.colors.mainText} width={18} height={18} />,
        status: requirements.selfie,
        action: () => {
          Navigation.navigate('SelfieVerification');
        },
      },
      {
        title: 'Identity Card',
        icon: <File color={theme.colors.mainText} width={18} height={18} />,
        status: requirements.document,
        action: () => {
          Navigation.navigate('DocumentVerification');
        },
      },
    ],
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
        <ScreenWrapper style={{ flex: 1, paddingVertical: 24 }}>
          <HeaderNav onBack={Navigation.goBack} title={`Account Verification`} />
          <View style={{ gap: 38 }}>
            <Text color="mainText">
              To eliminate all restrictions on your account, we require identity verification.
            </Text>

            <View style={{ gap: 24 }}>
              {kycList.map((item) => (
                <TouchableOpacity
                  key={item.title}
                  onPress={() => {
                    if (active === item.title) return setActive('');

                    setActive(item.title);
                  }}
                  style={[
                    styles.kycList,
                    {
                      borderBottomColor: theme.colors.grey5,
                    },
                  ]}
                >
                  <View style={styles.kycItem}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                      <View
                        style={[
                          styles.kycIcon,
                          {
                            backgroundColor: theme.colors.grey4,
                          },
                        ]}
                      >
                        {item.icon}
                      </View>
                      <Text weight={600}>{item.title}</Text>
                    </View>

                    <View>
                      {active === item.title ? (
                        <MinusCircle color={theme.colors.mainText} />
                      ) : (
                        <CirclePlus color={theme.colors.mainText} />
                      )}
                    </View>
                  </View>
                  {active === item.title && (
                    <View
                      style={{
                        backgroundColor: theme.colors.grey4,
                        padding: 16,
                        borderRadius: 16,
                        marginTop: 12,
                        gap: 16,
                      }}
                    >
                      {kycItem[item.title as keyof typeof kycItem]?.map((item) => (
                        <TouchableOpacity
                          key={item.title}
                          onPress={() => {
                            if (item.status !== 1) {
                              item.action();
                            }
                          }}
                          style={[
                            styles.docItem,
                            {
                              backgroundColor: theme.colors.background,
                            },
                          ]}
                        >
                          <View
                            style={{
                              flexDirection: 'row',
                              gap: 12,
                            }}
                          >
                            <View
                              style={[
                                styles.docIcon,
                                {
                                  backgroundColor: theme.colors.grey4,
                                },
                              ]}
                            >
                              {item.icon}
                            </View>
                            <View>
                              <Text style={{ marginBottom: 8, marginTop: 8 }} weight={500}>
                                {item.title}
                              </Text>
                              <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center' }}>
                                <Text color="secondaryText" fontSize={12}>
                                  Status:
                                </Text>
                                <Text fontSize={12} color={item.status === 1 ? 'green1' : 'error'}>
                                  {item.status === 1 ? 'Verified' : 'Unverified'}
                                </Text>
                              </View>
                            </View>
                          </View>

                          {item.status === 1 ? (
                            <View
                              style={[
                                styles.docStatus,
                                {
                                  backgroundColor: theme.colors.primary,
                                },
                              ]}
                            >
                              <Check
                                strokeWidth="4"
                                color={theme.colors.background}
                                width={12}
                                height={12}
                              />
                            </View>
                          ) : (
                            <ChevronRight color={theme.colors.secondaryText} />
                          )}
                        </TouchableOpacity>
                      ))}
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </ScreenWrapper>
      </SafeAreaView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  kycList: { borderBottomWidth: 0.5, paddingBottom: 24 },
  kycItem: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  kycIcon: {
    width: 45,
    height: 45,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docItem: {
    flexDirection: 'row',
    borderRadius: 16,
    padding: 16,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  docIcon: {
    width: 32,
    height: 32,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  docStatus: {
    borderRadius: 20,
    width: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
