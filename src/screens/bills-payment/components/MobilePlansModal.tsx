import { useTheme } from '@/contexts/ThemeContext';
import { SearchIcon } from 'lucide-react-native';
import Text from '@/components/Text';
import { View, TouchableOpacity, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import ModalComponent from '@/components/Modal/ModalComponent';
import HeaderNav from '@/components/HeaderNav';
import useListDataPlans from '../hooks/useListDataPlans';
import { NetworkTypes } from '@/api/payment/types';
import TextInput from '@/components/Inputs/TextInput';
import { useMemo, useState } from 'react';
import { DataPlan } from '@/models/payment';
import { Error } from '@/components/Icons';
import Button from '@/components/Button';

type Props = {
  visible: boolean;
  onChange: (value: DataPlan) => void;
  onClose: () => void;
  network: NetworkTypes;
};
export default function MobilePlansModal({ visible, onChange, onClose, network }: Props) {
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const { dataPlans, isLoading, error, refetchDataPlans } = useListDataPlans(network);

  const filteredOptions = useMemo(
    () =>
      dataPlans?.categories?.filter((option) =>
        option.name.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [search, dataPlans?.categories],
  );

  return (
    <ModalComponent visible={visible} transparent>
      <View
        style={{
          backgroundColor: theme.colors.background,
          borderRadius: 32,
          paddingHorizontal: 20,
          paddingVertical: 40,
          height: '90%',
        }}
      >
        <View>
          <HeaderNav title="Select Data Plan" onBack={onClose} />
        </View>
        <View style={{ marginBottom: 16 }}>
          <TextInput
            placeholder="Search data plan by amount, validity, etc"
            value={search}
            onChangeText={setSearch}
            endAdornment={<SearchIcon />}
          />
        </View>

        {error && (
          <View
            style={{
              height: 400,
              justifyContent: 'center',
              alignItems: 'center',
              maxWidth: '95%',
              marginHorizontal: 'auto',
            }}
          >
            <Error />
            <Text textAlign="center" fontSize={16} style={{ marginVertical: 24 }}>
              {error || ' Failed to load plans. Please try again.'}
            </Text>
            <Button text="Try again" onPress={refetchDataPlans} />
          </View>
        )}

        {!error &&
          (isLoading ? (
            <View style={{ height: 400, justifyContent: 'center', alignItems: 'center' }}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          ) : (
            <FlatList
              data={filteredOptions}
              keyExtractor={(item) => item.code}
              renderItem={({ item }) => (
                <>
                  <TouchableOpacity
                    onPress={() => {
                      setSearch('');
                      onChange(item);
                    }}
                    style={styles.option}
                  >
                    <Text
                      fontSize={16}
                      style={{
                        textTransform: 'capitalize',
                        width: '100%',
                      }}
                    >
                      {item.name?.toLowerCase()}
                    </Text>
                  </TouchableOpacity>
                </>
              )}
              ListEmptyComponent={
                <View style={{ padding: 24, alignItems: 'center' }}>
                  <Text>No data plan found.</Text>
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
    gap: 12,
  },
});
