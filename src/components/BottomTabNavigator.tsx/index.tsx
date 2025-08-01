import React from 'react';
import { useLinkBuilder } from '@react-navigation/native';
import { Dimensions, View } from 'react-native';
import { useTheme } from '@/contexts/ThemeContext';
import { PlatformPressable } from '@react-navigation/elements';
import Text from '../Text';

const { width } = Dimensions.get('window');

export default function BottomTabNavigator({ state, descriptors, navigation }) {
  const { theme } = useTheme();
  const { buildHref } = useLinkBuilder();
  const smallScreen = width < 361;

  return (
    <View
      style={{
        backgroundColor: theme.colors.grey2,
        borderTopRightRadius: 28,
        borderTopLeftRadius: 28,
        borderTopColor: theme.colors.darkGrey,
        paddingTop: 1.5,
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          paddingTop: 16,
          paddingBottom: 24,
          paddingHorizontal: smallScreen ? 0 : 15,
          backgroundColor: theme.colors.background,
          borderTopRightRadius: 28,
          borderTopLeftRadius: 28,
        }}
      >
        {state.routes.map((route, index) => {
          const { options } = descriptors[route.key];
          const label = typeof options.tabBarLabel === 'string' ? options.tabBarLabel : route.name;

          const isFocused = state.index === index;
          const color = isFocused ? theme?.colors.primary : theme.colors.secondaryText;

          const icon = options.tabBarIcon?.({ focused: isFocused, color, size: 24 });

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(route.name);
            }
          };

          const onLongPress = () => {
            navigation.emit({
              type: 'tabLongPress',
              target: route.key,
            });
          };

          return (
            <PlatformPressable
              key={route.key}
              href={buildHref(route.name)}
              accessibilityState={isFocused ? { selected: true } : {}}
              accessibilityLabel={options.tabBarAccessibilityLabel}
              testID={options.tabBarButtonTestID}
              onPress={onPress}
              onLongPress={onLongPress}
              style={{
                flex: 1,
                alignItems: 'center',
              }}
            >
              <View>{icon}</View>

              <Text numberOfLines={1} fontSize={11} style={{ color, marginTop: 5 }}>
                {label}
              </Text>
            </PlatformPressable>
          );
        })}
      </View>
    </View>
  );
}
