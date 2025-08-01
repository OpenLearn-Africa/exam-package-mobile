import HeaderNav from '@/components/HeaderNav';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { ProfileStackParamList } from '@/routes/ProfileStack';
import ScreenWrapper from '@/styles/ScreenWrapper';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import Facebook from '@/assets/icons/facebook.svg';
import Whatsapp from '@/assets/icons/whatsapp.svg';
import Telegram from '@/assets/icons/telegram.svg';
import { Copy, Share2 } from 'lucide-react-native';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
  Share,
  Image,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { referralList } from '@/api/referral';
import Clipboard from '@react-native-clipboard/clipboard';

export default function ReferAndEarn() {
  const Navigation = useNavigation<NativeStackNavigationProp<ProfileStackParamList>>();
  const { theme } = useTheme();

  const { data: referralData } = useQuery({
    queryKey: ['referral'],
    queryFn: async () => {
      const res = await referralList();
      return res.data;
    },
  });

  const { total_point_earning, total_referred, my_referral_code } = referralData?.data || {};

  const copyToClipboard = async () => {
    Clipboard.setString(my_referral_code || '');
  };

  const handleShare = async () => {
    try {
      const shareOptions = {
        title: 'Join Myecurrency Network',
        message: `Join Myecurrency Network with this code ${referralData?.data.my_referral_code} on https://app.myecurrencyng.co/createaccount`,
        url: 'https://app.myecurrencyng.co/createaccount',
      };
      await Share.share(shareOptions);
    } catch (error) {
      console.error('Error sharing referral code:', error);
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView
        contentContainerStyle={[styles.scrollView, { backgroundColor: theme.colors.background }]}
      >
        <ScreenWrapper style={styles.wrapper}>
          <HeaderNav title="Refer And Earn" onBack={Navigation.goBack} />
          <Text style={styles.titleText} weight={500}>
            Earn 5 points for referring your friends to the platform
          </Text>

          {/* Referral Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Share Referral Code</Text>
            <View style={styles.referralBox}>
              <Text style={styles.label}>Unique Referral Code</Text>
              <View style={styles.codeRow}>
                <Text style={styles.referralCode} weight={600}>
                  {my_referral_code}
                </Text>
                <TouchableOpacity onPress={copyToClipboard} style={styles.copyButton}>
                  <Copy size={20} color="#ff9500" />
                  <Text>Copy</Text>
                </TouchableOpacity>
              </View>

              <View style={styles.divider} />

              <Text style={styles.label}>Invite Friends</Text>
              <View style={styles.inviteRow}>
                <View style={styles.iconRow}>
                  <Facebook />
                  <Whatsapp />
                  <Telegram />
                  <Image source={require('@/assets/images/twitter.png')} />
                </View>
                <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
                  <Share2 size={30} />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Share Link */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Share link</Text>
            <View style={styles.linkBox}>
              <Text style={styles.linkText}>https://app.myecurrencyng.co/createaccount_</Text>
            </View>
          </View>

          {/* Referral Stats */}
          <View style={styles.statsBox}>
            <Text style={styles.sectionTitle} weight={500}>
              Referral Details
            </Text>
            <View style={styles.statsGroup}>
              <View style={styles.statRow}>
                <Text style={styles.statText}>Total Referred</Text>
                <Text style={styles.statValue} weight={600}>
                  {total_referred}
                </Text>
              </View>
              <View style={styles.statRow}>
                <Text style={styles.statText}>Lifetime Referral Point Earning</Text>
                <Text style={styles.statValue} weight={600}>
                  {total_point_earning}
                </Text>
              </View>
            </View>
          </View>
        </ScreenWrapper>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  wrapper: {
    paddingVertical: 24,
  },
  scrollView: {
    flexGrow: 1,
  },
  titleText: {
    fontSize: 14,
    maxWidth: 300,
    marginHorizontal: 'auto',
    marginVertical: 25,
    textAlign: 'center',
  },
  section: {
    padding: 10,
  },
  sectionTitle: {
    marginBottom: 20,
    fontSize: 14,
  },
  referralBox: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#DFE2E4',
  },
  label: {
    marginBottom: 20,
    fontSize: 14,
  },
  codeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  referralCode: {
    fontSize: 14,
    backgroundColor: '#FFF7EE',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  divider: {
    borderBottomColor: '#DFE2E4',
    borderBottomWidth: 1,
    marginVertical: 16,
  },
  inviteRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  shareButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  linkBox: {
    padding: 16,
    marginBottom: 20,
    borderRadius: 8,
    backgroundColor: '#F8F8F8',
  },
  linkText: {
    fontWeight: '500',
    fontSize: 16,
    marginBottom: 6,
  },
  statsBox: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 0.5,
    borderColor: '#DFE2E4',
  },
  statsGroup: {
    gap: 15,
  },
  statRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statText: {
    fontSize: 12,
  },
  statValue: {
    fontSize: 14,
  },
});
