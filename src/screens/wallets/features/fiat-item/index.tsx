import Text from '@/components/Text';
import { COIN_IMAGE_PATH } from '@/constants/variables';
import { useTheme } from '@/contexts/ThemeContext';
import { DigitalWallet } from '@/models/wallet';
import { formatMoney } from '@/utils/number';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function FiatItem({ fiat, onPress }: { fiat: DigitalWallet; onPress: () => void }) {
  const { theme } = useTheme();

  console.log({ fiat });

  return (
    <TouchableOpacity onPress={onPress} style={styles.cryptoRow}>
      <View style={styles.cryptoItem}>
        <View>
          <Image
            source={{
              uri: `${COIN_IMAGE_PATH}${fiat?.token}.png`,
            }}
            style={{ width: 30, height: 30, borderRadius: 30 }}
            resizeMode="contain"
          />
        </View>

        <View>
          <Text fontSize={15} weight={500} style={{ marginBottom: 2 }}>
            {fiat?.token}
          </Text>
          <Text fontSize={12} color="secondaryText">
            {fiat?.token}
          </Text>
        </View>
      </View>

      <View>
        <Text textAlign="right">
          {formatMoney(fiat?.balance)} {fiat.token}
        </Text>
        <View style={[styles.cryptoUsdContent, { backgroundColor: theme.colors.primaryLight }]}>
          <Text color="primary" fontSize={12} textAlign="right">
            ${formatMoney(0)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: 40,
    flex: 1,
    paddingBottom: 24,
  },
  nairaValue: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    marginBottom: 42,
  },
  cryptoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cryptoItem: { flexDirection: 'row', gap: 10, alignItems: 'center' },
  cryptoUsdContent: {
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 10,
    alignSelf: 'flex-end',
    marginTop: 2,
  },
});
