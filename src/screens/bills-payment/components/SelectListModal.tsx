import { useTheme } from '@/contexts/ThemeContext';
import { Check, SearchIcon, SquareMenuIcon } from 'lucide-react-native';
import Text from '@/components/Text';
import {
  View,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  Image,
} from 'react-native';
import ModalComponent from '@/components/Modal/ModalComponent';
import HeaderNav from '@/components/HeaderNav';
import TextInput from '@/components/Inputs/TextInput';
import { useMemo, useState } from 'react';
import { Error } from '@/components/Icons';
import Button from '@/components/Button';

type Option = {
  label: string;
  value: string;
  logo?: string;
};
type Props = {
  visible: boolean;
  onChange: (value: Option) => void;
  onClose: () => void;
  title?: string;
  options: Array<Option>;
  loading?: boolean;
  error?: string;
  refetch?: () => void;
  searchPlaceholder?: string;
  value?: string;
  selectable?: boolean;
  noSearch?: boolean;
};
export default function SelectListModal({
  visible,
  onChange,
  onClose,
  title,
  options,
  loading,
  error,
  refetch,
  searchPlaceholder,
  selectable,
  value,
  noSearch,
}: Props) {
  const { theme } = useTheme();
  const [search, setSearch] = useState('');

  const filteredOptions = useMemo(
    () =>
      options?.filter((option) => option.label.toLowerCase().includes(search.trim().toLowerCase())),
    [search, options],
  );

  return (
    <ModalComponent visible={visible} transparent>
      <View
        style={{
          backgroundColor: theme.colors.background,
          borderRadius: 32,
          paddingHorizontal: 20,
          paddingVertical: 40,
          height: noSearch ? 'auto' : '90%',
        }}
      >
        <View>
          <HeaderNav title={title ?? 'Select'} onBack={onClose} />
        </View>

        {!noSearch && (
          <View style={{ marginBottom: 16 }}>
            <TextInput
              placeholder={searchPlaceholder ?? 'Search'}
              value={search}
              onChangeText={setSearch}
              endAdornment={<SearchIcon />}
            />
          </View>
        )}

        {error && (
          <View
            style={{
              height: 400,
              justifyContent: 'center',
              alignItems: 'center',
              maxWidth: '95%',
              marginHorizontal: 'auto',
              gap: 24,
            }}
          >
            <Error />
            <Text textAlign="center" fontSize={16}>
              {error || ' Failed to load plans. Please try again.'}
            </Text>
            {refetch && <Button text="Try again" onPress={refetch} />}
          </View>
        )}

        {!error &&
          (loading ? (
            <View style={{ height: 400, justifyContent: 'center', alignItems: 'center' }}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          ) : (
            <FlatList
              data={filteredOptions}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <>
                  <TouchableOpacity
                    onPress={() => {
                      setSearch('');
                      onChange(item);
                    }}
                    style={styles.option}
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 12,
                        flex: 1,
                      }}
                    >
                      {item.logo !== undefined &&
                        (item.logo ? (
                          <Image
                            source={{ uri: item.logo }}
                            style={{ width: 40, height: 40, borderRadius: 40 }}
                          />
                        ) : (
                          <View
                            style={{
                              width: 40,
                              height: 40,
                              borderRadius: 40,
                              backgroundColor: theme.colors.grey1,
                              justifyContent: 'center',
                              alignItems: 'center',
                            }}
                          >
                            <SquareMenuIcon width={22} height={22} color={theme.colors.mainText} />
                          </View>
                        ))}

                      <Text
                        fontSize={16}
                        numberOfLines={1}
                        style={{
                          textTransform: 'capitalize',
                          maxWidth: selectable ? '80%' : '90%',
                        }}
                      >
                        {item.label?.toLowerCase()}
                      </Text>
                    </View>

                    {selectable && (
                      <View
                        style={{
                          width: 24,
                          height: 24,
                          borderRadius: 12,
                          backgroundColor:
                            value === item.value ? theme.colors.primary : theme.colors.transparent,
                          borderWidth: 0.5,
                          borderColor:
                            value === item.value ? theme.colors.primary : theme.colors.grey5,
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        {value === item.value && (
                          <Check size={16} color={theme.colors.background} />
                        )}
                      </View>
                    )}
                  </TouchableOpacity>
                </>
              )}
              ListEmptyComponent={
                <View style={{ padding: 24, alignItems: 'center' }}>
                  <Text>No result found.</Text>
                </View>
              }
            />
          ))}
      </View>
    </ModalComponent>
  );
}

const styles = StyleSheet.create({
  option: {
    paddingVertical: 20,
    paddingHorizontal: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    width: '100%',
  },
});
