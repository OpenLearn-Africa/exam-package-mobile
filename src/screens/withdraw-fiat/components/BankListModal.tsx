import React, { useState, useMemo, useEffect } from 'react';
import HeaderNav from '@/components/HeaderNav';
import TextInput from '@/components/Inputs/TextInput';
import ModalComponent from '@/components/Modal/ModalComponent';
import Text from '@/components/Text';
import { useTheme } from '@/contexts/ThemeContext';
import BankIcon from '@/assets/icons/bank.svg';
import { StyleSheet, TouchableOpacity, FlatList, View, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { SearchIcon } from 'lucide-react-native';
import useListBanks from '../hooks/useListBank';
import { Bank } from '@/models/payment';

export default function BankListModal({
  isModalVisible,
  onClose,
  onContinue,
  suggesstion,
}: {
  isModalVisible: boolean;
  onClose: () => void;
  onContinue: (selected: Bank) => void;
  suggesstion: Array<Bank>;
}) {
  const { theme } = useTheme();
  const [search, setSearch] = useState('');
  const { banks } = useListBanks();
  const opt = suggesstion?.length > 0 ? suggesstion : banks!;
  const [options, setOptions] = useState<Array<Bank>>(opt);

  useEffect(() => {
    if (suggesstion?.length) {
      setOptions(suggesstion);
      return;
    }

    setOptions(banks!);
  }, [suggesstion, banks]);

  const filteredOptions = useMemo(
    () =>
      options?.filter((option) =>
        option.bank_name.toLowerCase().includes(search.trim().toLowerCase()),
      ),
    [search, options],
  );

  return (
    <ModalComponent visible={isModalVisible} animationType="slide" transparent>
      <View
        style={{
          backgroundColor: theme.colors.background,
          paddingHorizontal: 20,
          paddingVertical: 40,
          maxHeight: '90%',
          position: 'relative',
          borderRadius: 32,
          flex: 1,
          width: '100%',
        }}
      >
        <SafeAreaView style={{ flex: 1 }}>
          <View>
            <HeaderNav title="Select Bank" marginBottom={24} onBack={onClose} />
          </View>
          <View style={{ marginBottom: 16 }}>
            <TextInput
              placeholder="Search bank name"
              value={search}
              onChangeText={setSearch}
              endAdornment={<SearchIcon />}
            />
          </View>
          <FlatList
            data={filteredOptions}
            keyExtractor={(item) => item.bank_code}
            renderItem={({ item, index }) => (
              <>
                <TouchableOpacity
                  onPress={() => {
                    onContinue(item);
                    setSearch('');
                  }}
                  style={styles.option}
                >
                  {item.bank_logo ? (
                    <Image
                      source={{ uri: item.bank_logo }}
                      style={{ width: 40, height: 40, borderRadius: 30, zIndex: 2 }}
                      resizeMode="contain"
                    />
                  ) : (
                    <View
                      style={{
                        backgroundColor: theme.colors.grey1,
                        borderRadius: 30,
                        width: 40,
                        height: 40,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      <BankIcon />
                    </View>
                  )}
                  <Text
                    fontSize={16}
                    style={{
                      textTransform: 'capitalize',
                      width: '100%',
                    }}
                  >
                    {item.bank_name?.toLowerCase()}
                  </Text>
                </TouchableOpacity>

                {index === (filteredOptions?.length || 0) - 1 && suggesstion?.length > 0 && (
                  <View style={{ marginTop: 24 }}>
                    <TouchableOpacity
                      onPress={() => {
                        setOptions(banks!);
                      }}
                    >
                      <Text>Can't find your bank? See more</Text>
                    </TouchableOpacity>
                  </View>
                )}
              </>
            )}
            ListEmptyComponent={
              <View style={{ padding: 24, alignItems: 'center' }}>
                <Text>No banks found.</Text>
              </View>
            }
          />
        </SafeAreaView>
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
