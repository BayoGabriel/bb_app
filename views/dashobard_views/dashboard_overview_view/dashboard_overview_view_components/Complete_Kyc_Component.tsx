import { Forward_Arrow, Kyc_Person_Icon } from '@/assets';
import App_Text from '@/components/ui/Text';
import Text_And_Loading_Text from '@/components/ui/Text_And_Loading_Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { kyc_completion_type } from '@/types/components_types/widget_type';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle } from 'react-native-svg';

const RADIUS = 25;
const STROKE = 7;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const Complete_Kyc_Component = ({ progress, onPress }: kyc_completion_type) => {
  const normalizedProgress = Math.min(Math.max(progress ?? 0, 0), 100);
  const strokeDashoffset =
    CIRCUMFERENCE - (CIRCUMFERENCE * normalizedProgress) / 100;

  return (
    <View style={styles.container}>
      <View style={styles.icon}>
        {progress === undefined ? (
          <Kyc_Person_Icon />
        ) : (
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Svg width={60} height={60}>
              <Circle
                cx="30"
                cy="30"
                r={RADIUS}
                stroke={COLORS.kycColor}
                strokeWidth={STROKE}
                opacity={0.2}
                fill="none"
              />
              <Circle
                cx="30"
                cy="30"
                r={RADIUS}
                stroke={COLORS.faintWork}
                strokeWidth={STROKE}
                strokeDasharray={`${CIRCUMFERENCE} ${CIRCUMFERENCE}`}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="none"
              />
            </Svg>
            <View style={{ position: 'absolute', alignItems: 'center' }}>
              <App_Text
                title={`Kyc`}
                style={{
                  fontSize: SIZES.xSmall,
                  fontWeight: '400',
                  color: COLORS.steelBlue,
                }}
              />
              <App_Text
                title={`${normalizedProgress}%`}
                style={{
                  fontSize: SIZES.small,
                  fontWeight: '600',
                  color: COLORS.greyBlue,
                }}
              />
            </View>
          </View>
        )}
      </View>

      <View style={{ flexDirection: 'column', gap: SIZES.small }}>
        <Text_And_Loading_Text
          containerStyle={{ gap: 3 }}
          firstText={
            progress === undefined
              ? 'Get Started'
              : 'KYC Verification Incomplete '
          }
          secondText={
            progress === undefined
              ? 'Complete Your KYC Verification to Unlock Full Features'
              : `Your KYC is ${normalizedProgress}% Complete. Verify Your Identity to Proceed`
          }
          firstTextStyle={styles.firstText}
          secondTextStyle={styles.secondText}
        />

        <Pressable
          onPress={onPress}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 2 }}
        >
          <App_Text
            title={
              progress === undefined ? 'Get Started' : 'Continue Verification'
            }
            style={{
              fontSize: SIZES.small,
              fontWeight: '500',
              color: COLORS.linkBlue,
            }}
          />
          <View style={{ width: SIZES.small, height: SIZES.small }}>
            <Forward_Arrow color={COLORS.linkBlue} />
          </View>
        </Pressable>
      </View>
    </View>
  );
};

export default Complete_Kyc_Component;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: SIZES.small,
    paddingHorizontal: SIZES.xSmall,
    paddingVertical: SIZES.small,
    backgroundColor: COLORS.rareBgColor,
    borderRadius: SIZES.small,
    alignItems: 'center',
  },
  icon: {
    width: SIZES.xxxlLarge,
    height: SIZES.xxxlLarge,
    alignItems: 'center',
    justifyContent: 'center',
  },
  firstText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '600',
    color: COLORS.greyBlue,
  },
  secondText: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.greyBlue,
    width: '80%',
  },
});
