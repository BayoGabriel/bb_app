import { COLORS } from '@/constants/Colors';
import {
  profile_personal_steps,
  profile_steps,
} from '@/constants/data/dashboard_data/profile_data';
import { tier_increamental_level_styles } from '@/styles/components_styles/widget_styles/tier_increamental_level_styles';
import { tier_increamental_level_type } from '@/types/components_types/widget_type';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import React from 'react';
import { View } from 'react-native';
import App_Text from '../ui/Text';

const Get_Progress_Style = (counter: number) => [
  tier_increamental_level_styles.progress_state,
  counter < 1
    ? tier_increamental_level_styles.beginningPoint
    : counter === 1
    ? tier_increamental_level_styles.startingPoint
    : counter === 2
    ? tier_increamental_level_styles.halfPoint
    : tier_increamental_level_styles.endingPoint,
];

const Get_Two_Progress_Style = (counter: number) => [
  tier_increamental_level_styles.progress_state,
  counter < 1
    ? tier_increamental_level_styles.beginningPoint
    : counter === 1
    ? tier_increamental_level_styles.startingPoint
    : counter === 2
    ? tier_increamental_level_styles.endingPoint
    : tier_increamental_level_styles.endingPoint,
];

const Level_Circle = ({ active }: { active: boolean }) =>
  active ? (
    <View
      style={[
        tier_increamental_level_styles.circleWrapper,
        tier_increamental_level_styles.current,
      ]}
    >
      <FontAwesome name="check" size={12} color={COLORS.white} />
    </View>
  ) : (
    <View style={tier_increamental_level_styles.LevelIndicator} />
  );

// Define the TierIncreamentalLevel component
const Tier_Increamental_Level = ({
  progress_counter,
}: tier_increamental_level_type) => {
  return (
    <View style={tier_increamental_level_styles.container}>
      {/* Progress bar */}
      <View style={tier_increamental_level_styles.progress_container}>
        <View style={tier_increamental_level_styles.progress_state_normal} />
        <View style={Get_Progress_Style(progress_counter)} />

        {profile_steps.map((_, index) => (
          <Level_Circle key={index} active={progress_counter >= index + 1} />
        ))}
      </View>

      {/* Tier labels */}
      <View style={tier_increamental_level_styles.progress_container}>
        {profile_steps.map((step, index) => {
          const isActive = progress_counter === index + 1;
          return isActive ? (
            <View key={index} style={step.levelStyles.textDecorator}>
              <FontAwesome
                name="caret-up"
                size={24}
                color={COLORS.Primary}
                style={step.levelStyles.caretStyle}
              />
              <App_Text
                title={step.title}
                style={tier_increamental_level_styles.levelTextDecoratorText}
              />
            </View>
          ) : (
            <App_Text
              key={index}
              title={step.title}
              style={[
                tier_increamental_level_styles.levelText,
                index === 1 && progress_counter === 3
                  ? tier_increamental_level_styles.levelTextShift
                  : {},
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

export default Tier_Increamental_Level;

export const Tier_Two_Increamental_Level = ({
  progress_counter,
}: tier_increamental_level_type) => {
  return (
    <View style={tier_increamental_level_styles.container}>
      {/* Progress bar */}
      <View style={tier_increamental_level_styles.progress_container}>
        <View style={tier_increamental_level_styles.progress_state_normal} />
        <View style={Get_Two_Progress_Style(progress_counter)} />

        {/* {profile_steps.map((_, index) => (
          <Level_Circle key={index} active={progress_counter >= index + 1} />
        ))} */}
      </View>

      {/* Tier labels */}
      <View style={tier_increamental_level_styles.progress_container}>
        {profile_personal_steps.map((step, index) => {
          const isActive = progress_counter === index + 1;
          return isActive ? (
            <View key={index} style={step.levelStyles.textDecorator}>
              <FontAwesome
                name="caret-up"
                size={24}
                color={COLORS.Primary}
                style={step.levelStyles.caretStyle}
              />
              <App_Text
                title={step.title}
                style={tier_increamental_level_styles.levelTextDecoratorText}
              />
            </View>
          ) : (
            <App_Text
              key={index}
              title={step.title}
              style={[
                tier_increamental_level_styles.levelText,
                index === 1 && progress_counter === 3
                  ? tier_increamental_level_styles.levelTextShift
                  : {},
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};
