import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import Octicons from '@expo/vector-icons/Octicons';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import React, { JSX } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';

const Custom_Tab_Bar = ({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) => {
  const icon: Record<string, (props: any) => JSX.Element> = {
    index: (props) => (
      <Octicons name="home" size={22} color="black" {...props} />
    ),
    History: (props) => (
      <Octicons name="history" size={22} color="black" {...props} />
    ),
    cards: (props) => (
      <Octicons name="credit-card" size={22} color="black" {...props} />
    ),
    Profile: (props) => (
      <Octicons name="person" size={22} color="black" {...props} />
    ),
  };

  return (
    <View style={styles.tabContainer}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;

        const isFocused = state.index === index;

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
          <TouchableOpacity
            key={route.key}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={styles.touchStyles}
          >
            {icon[route.name] ? (
              icon[route.name]({
                color: isFocused ? COLORS?.accentColor : COLORS?.greyLigthText,
              })
            ) : (
              <Octicons name="question" size={24} color="#222" />
            )}
            <App_Text title={`${label}`} style={styles.textLabelStyle} />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

export default Custom_Tab_Bar;

const styles = StyleSheet.create({
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: COLORS.white,
    width: '98%',
    marginHorizontal: 'auto',
    borderTopEndRadius: 40,
    borderTopStartRadius: 40,
    paddingVertical: 15,
    position: 'absolute',
    bottom: 0,
  },
  touchStyles: {
    flex: 1,
    alignItems: 'center',
    padding: 10,
    gap: 6,
  },
  textLabelStyle: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.greyBlue,
  },
});
