import React from 'react';
import Text from '../Text';
import { useTheme } from '@/contexts/ThemeContext';
import { TouchableOpacity, View } from 'react-native';

type Props = {
  tabs: Array<{ title: string }>;
  active: string;
  setActive: (value: string) => void;
};

export function Tab({ tabs, active, setActive }: Props) {
  const { theme } = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: theme.colors.grey1,
        alignItems: 'center',
        borderRadius: 16,
        width: '100%',
      }}
    >
      {tabs.map((item) => (
        <TouchableOpacity
          key={item.title}
          onPress={() => setActive(item.title)}
          style={{
            ...(active === item.title && { backgroundColor: theme.colors.primary }),
            height: 40,
            justifyContent: 'center',
            flex: 1,
            borderRadius: 20,
          }}
        >
          <Text color={active === item.title ? 'background' : ''} textAlign="center" weight={500}>
            {item.title}
          </Text>
        </TouchableOpacity>
      ))}

      {/* <View
        style={{
          height: 40,
          flex: 1,
          justifyContent: 'center',
          borderRadius: 20,
        }}>
        <Text textAlign="center" weight={500}>
          Transactions
        </Text>
      </View> */}
    </View>
  );
}
