import { View } from 'react-native';
import { Check, X } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

export const Error = () => {
  const { theme } = useTheme();

  return (
    <View
      style={{
        width: 75,
        height: 75,
        backgroundColor: '#FFE5E6',
        borderRadius: 70,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
      }}
    >
      <X style={{ alignSelf: 'center' }} size={46} color={theme.colors.error} />
    </View>
  );
};

export const Success = () => {
  const { theme } = useTheme();

  return (
    <View
      style={{
        width: 75,
        height: 75,
        backgroundColor: '#DFF9D5',
        borderRadius: 70,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
      }}
    >
      <Check style={{ alignSelf: 'center' }} size={46} color={theme.colors.green1} />
    </View>
  );
};
