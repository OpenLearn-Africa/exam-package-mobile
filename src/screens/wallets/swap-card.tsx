import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import { COIN_IMAGE_PATH } from '@/constants/variables';
import Svg, { Path } from 'react-native-svg';
import { useState } from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  TextInput,
  View,
  Modal,
  Pressable,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { ChevronDown, WalletIcon } from 'lucide-react-native';

const { width } = Dimensions.get('window');
const curveHeight = 200;

function SvgTop() {
  return (
    <Svg width={width} height={curveHeight} style={{ position: 'absolute', top: 0, left: 0 }}>
      <Path
        d={`
            M30,0
            Q${width / 2}, 45 ${width}, -20
            L500,0
            L0,0
            Z
        `}
        fill="white"
      />
    </Svg>
  );
}

function SvgBottom() {
  return (
    <Svg width={width} height={curveHeight} style={{ position: 'absolute', bottom: 0, left: 0 }}>
      <Path
        d={`
            M30,${curveHeight}
            Q${width / 2},${curveHeight - 45} ${width},${curveHeight + 20}
            L${width},${curveHeight}
            L0,${curveHeight}
            Z
        `}
        fill="white"
      />
    </Svg>
  );
}

export default function SwapCard({
  side,
  currency,
  balance,
  options,
  onChangeOption,
  amount,
  onChangeText,
  disabled,
  onMaxAmount,
}: {
  side: 'quote' | 'base';
  currency: string;
  balance?: string;
  options: Array<{ label: string; value: string }>;
  onChangeOption?: (value: string) => void;
  onChangeText?: (value: string) => void;
  amount?: string;
  disabled?: boolean;
  onMaxAmount?: () => void;
}) {
  const [isModalVisible, setModalVisible] = useState(false);
  const { theme } = useTheme();
  const isBase = side === 'base';

  const formattedAmount = () => {
    return amount && amount !== ''
      ? (() => {
          // Remove leading zeros except for "0" or "0.xxx"
          let cleaned = amount.replace(/^0+(\d)/, '$1');
          // Split integer and decimal part
          const [int, dec] = cleaned.split('.');
          const formattedInt = int.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
          return dec !== undefined ? `${formattedInt}.${dec}` : formattedInt;
        })()
      : '';
  };

  const onChange = (value: string) => {
    if (onChangeText) {
      // Remove commas for processing
      let rawValue = value.replace(/,/g, '');
      // Remove leading zeros except for "0" or "0.xxx"
      rawValue = rawValue.replace(/^0+(\d)/, '$1');
      // Allow only numbers and up to 8 decimals
      const regex = /^(?:\d+|\d*\.\d{0,8})$/;
      if (rawValue === '' || regex.test(rawValue)) {
        onChangeText(rawValue);
      }
    }
  };

  return (
    <>
      <View
        style={{
          backgroundColor: theme.colors.grey1,
          padding: 20,
          height: 140,
          borderRadius: 24,
        }}
      >
        {isBase && <SvgTop />}
        {!isBase && <SvgBottom />}
        <View style={{ paddingTop: isBase ? 16 : 4, gap: 16, justifyContent: 'center' }}>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Text fontSize={12} color="darkGrey">
              {isBase ? ' You pay' : ' You receive'}
            </Text>

            {balance && (
              <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
                <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center' }}>
                  <WalletIcon color={theme.colors.secondaryText} size={14} />
                  <Text color="secondaryText" fontSize={12}>
                    {balance} {currency}
                  </Text>
                </View>

                {onMaxAmount && (
                  <TouchableOpacity
                    onPress={onMaxAmount}
                    style={{
                      backgroundColor: theme.colors.neutral,
                      paddingHorizontal: 10,
                      borderRadius: 89,
                      paddingVertical: 3,
                    }}
                  >
                    <Text weight={500} color="background" fontSize={10}>
                      Max
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>

          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <TouchableOpacity
              style={{ flexDirection: 'row', gap: 4, alignItems: 'center' }}
              onPress={() => {
                if (onChangeOption) {
                  setModalVisible(true);
                }
              }}
            >
              <Image
                source={{
                  uri: `${COIN_IMAGE_PATH}${currency?.toUpperCase()}.png`,
                }}
                style={{ width: 40, height: 40, borderRadius: 29 }}
                resizeMode="contain"
              />
              <Text weight={600} fontSize={16} color="darkGrey" style={{ maxWidth: '80%' }}>
                {currency}
              </Text>

              {!!onChangeOption && <ChevronDown size={20} color={theme.colors.darkGrey} />}
            </TouchableOpacity>

            <TextInput
              inputMode="decimal"
              keyboardType="decimal-pad"
              placeholder="0.00"
              value={formattedAmount()}
              onChangeText={onChange}
              editable={!disabled}
              style={{
                maxWidth: 180,
                fontSize: 24,
                fontWeight: '600',
                padding: 4,
              }}
            />
          </View>
        </View>
      </View>
      <Modal transparent visible={isModalVisible} animationType="fade">
        <Pressable
          style={styles.overlay}
          onPress={() => {
            setModalVisible(false);
          }}
        >
          <View style={[styles.modalContent, { backgroundColor: theme.colors.background }]}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    if (onChangeOption) {
                      onChangeOption(item.value);
                      setModalVisible(false);
                    }
                  }}
                  style={styles.option}
                >
                  <Text
                    style={{
                      color: item.value === 'value' ? theme.colors.primary : theme.colors.mainText,
                    }}
                  >
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.3)',
  },
  modalContent: {
    marginHorizontal: 20,
    borderRadius: 10,
    maxHeight: '60%',
    padding: 10,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
  },
});
