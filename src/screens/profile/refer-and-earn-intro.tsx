import React, { useCallback, useEffect, useRef } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import LinearGradient from 'react-native-linear-gradient';
import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import Button from '@/components/Button';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useTheme } from '@/contexts/ThemeContext';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import BottomSheetModalWrapper from '@/components/Sheet/BottomSheetModalWrapper';
import { useQuery } from '@tanstack/react-query';
import { referralList } from '@/api/referral';

type Props = {
  route: {
    params?: {
      openHowItWorks?: boolean;
    };
  };
};

export default function ReferAndEarnIntro({ route }: Props) {
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { openHowItWorks = false } = route.params ?? {};
  const { theme } = useTheme();

  const { data: referralData } = useQuery({
    queryKey: ['referral'],
    queryFn: async () => {
      const res = await referralList();
      console.log('Referral List:', res);
      return res.data;
    },
  });

  const { total_point_earning, total_referred } = referralData?.data || {};

  const earningModalRef = useRef<BottomSheetModal>(null);
  const infoModalRef = useRef<BottomSheetModal>(null);

  const openEarningModal = useCallback(() => {
    earningModalRef.current?.present();
  }, []);

  const openInfoModal = useCallback(() => {
    infoModalRef.current?.present();
  }, []);

  useEffect(() => {
    if (openHowItWorks) {
      openInfoModal();
    }
  }, []);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
      <ScrollView
        contentContainerStyle={[{ flexGrow: 1 }, { backgroundColor: theme.colors.background }]}
      >
        <ScreenWrapper style={{ paddingVertical: 24 }}>
          <HeaderNav title="" onBack={Navigation.goBack} />
          <View style={{ marginBottom: 20, alignItems: 'center', gap: 10 }}>
            <Text style={{ fontSize: 24 }} weight={700}>
              Refer a friend
            </Text>
            <Text style={{ fontSize: 14 }} weight={500}>
              Invite your friends and cash out
            </Text>
          </View>
          <View style={{ alignItems: 'center', marginBottom: 10, position: 'relative' }}>
            <Image
              style={{ position: 'absolute', bottom: 46, right: '18%', zIndex: 0 }}
              source={require('@/assets/vector/refer-circle.png')}
            />
            <Image style={{ zIndex: 0 }} source={require('@/assets/vector/refer.png')} />
          </View>
          <View style={{ gap: 20 }}>
            <TouchableOpacity>
              <Button text="Invite a Friend" onPress={() => Navigation.navigate('ReferAndEarn')} />
            </TouchableOpacity>

            <TouchableOpacity onPress={openEarningModal} style={styles.linkButton}>
              <Text style={styles.linkText}>Referral Point Balance</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={openInfoModal} style={styles.linkButton}>
              <Text style={{ textDecorationLine: 'underline', marginTop: 10 }}>
                What you stand to gain
              </Text>
            </TouchableOpacity>
          </View>
          <BottomSheetModalWrapper ref={earningModalRef} backgroundColor={theme.colors.background}>
            <ReferralEarningsCard
              totalPoints={total_point_earning ?? 0}
              totatReferred={total_referred ?? 0}
            />
          </BottomSheetModalWrapper>

          <BottomSheetModalWrapper ref={infoModalRef} backgroundColor={theme.colors.background}>
            <ReferralInfoModal />
          </BottomSheetModalWrapper>
        </ScreenWrapper>
      </ScrollView>
    </SafeAreaView>
  );
}

function ReferralEarningsCard({
  totatReferred,
  totalPoints,
}: {
  totatReferred: number;
  totalPoints: number;
}) {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title} weight={500}>
          Referral Earning Details
        </Text>
        <View style={styles.topRow}>
          <Text style={styles.subtitle}>Total Referred</Text>
          <LinearGradient
            colors={[theme.colors.primary, '#FFFFFFDA']}
            style={{
              width: 30,
              height: 30,
              borderRadius: 14,
              justifyContent: 'center',
              alignItems: 'center',
              elevation: 3,
            }}
          >
            <View
              style={{
                backgroundColor: '#fff',
                width: 20,
                height: 20,
                borderRadius: 9,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <Text style={{ fontSize: 14 }} weight={700}>
                {totatReferred}
              </Text>
            </View>
          </LinearGradient>
        </View>
        <View style={styles.earningRow}>
          <Text style={styles.earningText}>Total Referral Points Earning</Text>
          <View style={styles.pointsBox}>
            <Text style={styles.pointsText} weight={700}>
              {totalPoints}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
}

function ReferralInfoModal() {
  return (
    <View style={styles1.container}>
      <Image source={require('@/assets/images/refer-info-image.png')} style={styles1.image} />
      <Text style={styles1.title} weight={500}>
        Points you get for every referral and{'\n'}how much points it equates to
      </Text>
      <Text style={styles1.subtext}>You get 50 Naira for each referral point you make</Text>
      <View style={styles1.conversionRow}>
        <Text style={styles1.conversionText} weight={500}>
          1 Point ={' '}
        </Text>
        <View style={styles1.amountBox}>
          <Text style={styles1.amountText} weight={500}>
            ₦50
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  linkButton: {
    alignItems: 'center',
  },
  linkText: {
    fontSize: 14,
    textDecorationLine: 'underline',
    color: '#EA8820',
  },
  container: {
    padding: 20,
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#F28C28',
    borderRadius: 12,
    padding: 16,
    paddingBottom: 30,
    gap: 12,
  },
  title: {
    fontSize: 14,
    color: '#fff',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  subtitle: {
    color: '#fff',
    fontSize: 12,
  },
  circle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  circleText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  earningRow: {
    backgroundColor: '#fff',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 12,
  },
  earningText: {
    fontSize: 12,
  },
  pointsBox: {
    backgroundColor: '#F28C28',
    paddingVertical: 6,
    paddingHorizontal: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
  },
  pointsText: {
    fontSize: 14,
    color: '#fff',
  },
});

// ✅ Styles for ReferralInfoModal
const styles1 = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 20,
    marginTop: -30,
    alignItems: 'center',
  },
  image: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
  title: {
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 15,
  },
  subtext: {
    fontSize: 12,
    textAlign: 'center',
    color: '#555',
    marginBottom: 40,
  },
  conversionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  conversionText: {
    fontSize: 16,
  },
  amountBox: {
    backgroundColor: '#F28C28',
    paddingHorizontal: 12,
    paddingVertical: 4,
    marginLeft: 4,
  },
  amountText: {
    fontSize: 20,
    color: '#fff',
  },
});
