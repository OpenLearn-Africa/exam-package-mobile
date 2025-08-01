import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Text from '../Text';
import { Check, X } from 'lucide-react-native';

interface Props {
  password: string;
}

export default function PasswordValidator({ password }: Props) {
  const [validations, setValidations] = useState({
    length: false,
    uppercase: false,
    number: false,
    specialCharacter: false,
  });

  useEffect(() => {
    setValidations({
      length: password?.length >= 8,
      uppercase: /[A-Z]/.test(password),
      number: /\d/.test(password),
      specialCharacter: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    });
  }, [password]);

  const validationTypes = [
    {
      id: 'length',
      description: 'At least 8 characters',
    },
    {
      id: 'uppercase',
      description: '1 uppercase letter',
    },
    {
      id: 'number',
      description: '1 number',
    },
    {
      id: 'specialCharacter',
      description: '1 special character',
    },
  ];

  return (
    <View style={{ gap: 8 }}>
      {validationTypes.map((rule) => {
        const passed = validations[rule.id as keyof typeof validations];
        const Icon = passed ? Check : X;

        return (
          <View key={rule.id} style={styles.ruleRow}>
            <Icon size={16} color={passed ? 'green' : 'red'} />
            <Text fontSize={12} style={{ color: passed ? 'green' : 'red', marginLeft: 8 }}>
              {rule.description}
            </Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
