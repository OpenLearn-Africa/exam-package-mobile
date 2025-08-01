import { ChevronLeft } from 'lucide-react-native';
import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import Text from '../Text';
import { useTheme } from '@/contexts/ThemeContext';

export default function HeaderNav({
  onBack,
  title,
  marginBottom,
}: {
  onBack?: () => void;
  title: string;
  marginBottom?: number;
}) {
  const { theme } = useTheme();
  return (
    <View style={{ marginBottom: marginBottom || 42, zIndex: 2 }}>
      {onBack && (
        <TouchableOpacity style={{ position: 'absolute', top: -4, zIndex: 2 }} onPress={onBack}>
          <ChevronLeft color={theme.colors.mainText} size={30} />
        </TouchableOpacity>
      )}

      <Text color="mainText" weight={600} textAlign="center" fontSize={16}>
        {title}
      </Text>
    </View>
  );
}
