import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '../Text';
import { useTheme } from '@/contexts/ThemeContext';

type Props = {
  tabs: Array<{ title: string; value: string }>;
  active: string;
  setActive: (value: string) => void;
};

export function Tab2({ tabs, setActive, active }: Props) {
  const { theme } = useTheme();
  return (
    <View>
      <View
        style={{
          flexDirection: 'row',
          gap: 2,
          backgroundColor: theme.colors.grey1,
          height: 44,
          borderRadius: 16,
          alignItems: 'center',
          paddingHorizontal: 8,
          alignSelf: 'flex-start',
        }}
      >
        {tabs.map((item) => (
          <TouchableOpacity
            key={item.value}
            onPress={() => {
              setActive(item.value);
            }}
            style={{
              backgroundColor: active === item.value ? theme.colors.background : '',
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 12,
            }}
          >
            <Text
              fontSize={12}
              style={{
                color: active === item.value ? theme.colors.primary : theme.colors.secondaryText,
              }}
            >
              {item.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
