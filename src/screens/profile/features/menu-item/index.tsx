import { View, TouchableOpacity } from 'react-native';
import Text from '@/components/Text';
import { ChevronRight } from 'lucide-react-native';
import { useTheme } from '@/contexts/ThemeContext';

type Props = {
  title: string;
  description: string;
  action: () => void;
};

export default function MenuItem({ title, description, action }: Props) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity
      onPress={action}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 20,
        borderBottomColor: theme.colors.grey5,
        borderBottomWidth: 1,
        gap: 2,
      }}
    >
      <View style={{ maxWidth: '90%' }}>
        <Text numberOfLines={2} style={{ marginBottom: 8 }} weight={600}>
          {title}
        </Text>
        <Text fontSize={13} color="secondaryText" style={{ lineHeight: 18 }}>
          {description}
        </Text>
      </View>

      <ChevronRight color={theme.colors.secondaryText} size={20} />
    </TouchableOpacity>
  );
}
