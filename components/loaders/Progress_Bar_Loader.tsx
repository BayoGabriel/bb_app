// // import { Animated } from 'react-native';
// import { COLORS } from '@/constants/Colors';
// import { ProgressBar } from 'react-native-paper';

// import Animated, {
//   useAnimatedStyle,
//   withTiming,
// } from 'react-native-reanimated';

// const AnimatedBar = Animated.createAnimatedComponent(ProgressBar);

// export const Progress_Bar_Loader = () => {
//   // const style = useAnimatedStyle(() => ({
//   //   transform: [{ scaleX: withTiming(1.5, { duration: 10 }) }],
//   // }));

//   const animatedStyle = useAnimatedStyle(() => ({
//     opacity: withTiming(1, { duration: 100 }),
//     transform: [{ scaleX: withTiming(1, { duration: 650 }) }],
//   }));

//   return (
//     // <ProgressBar
//     //   indeterminate={true}
//     //   progress={0.5}
//     //   animatedValue={0.5}
//     //   color={'#0ecb817f'}
//     //   //   trackColor={'#0ecb8323'}
//     //   //   height={5}
//     // />

//     // <Animated.View style={{ transform: [{ scaleX: 2.3 }] }}>
//     //   <ProgressBar
//     //     indeterminate
//     //     color="#0ecb81"
//     //     style={{ height: 3 }}
//     //     progress={0.5}
//     //   />
//     // </Animated.View>

//     // <AnimatedBar indeterminate color="#0ecb81" style={[{ height: 3 }, style]} />

//     <AnimatedBar
//       indeterminate
//       color="#0ecb81"
//       style={[
//         {
//           height: 3,
//           opacity: 0,
//           transform: [{ scaleX: 0.6 }],
//           backgroundColor: COLORS.deep_green,
//         },
//         animatedStyle,
//       ]}
//     />
//   );
// };

// import { View } from 'react-native';
// import Animated, {
//   useAnimatedStyle,
//   useSharedValue,
//   withRepeat,
//   withTiming,
// } from 'react-native-reanimated';

// export const Progress_Bar_Loader = () => {
//   const translateX = useSharedValue(-100);

//   translateX.value = withRepeat(withTiming(300, { duration: 600 }), -1, false);

//   const style = useAnimatedStyle(() => ({
//     transform: [{ translateX: translateX.value }],
//   }));

//   return (
//     <View
//       style={{
//         height: 3,
//         overflow: 'hidden',
//         backgroundColor: '#0ecb8120',
//       }}
//     >
//       <Animated.View
//         style={[
//           {
//             width: '40%',
//             height: '100%',
//             backgroundColor: '#0ecb81',
//             borderRadius: 2,
//           },
//           style,
//         ]}
//       />
//     </View>
//   );
// };

// import { View } from 'react-native';
// import Animated, {
//   Easing,
//   useAnimatedStyle,
//   useSharedValue,
//   withRepeat,
//   withTiming,
// } from 'react-native-reanimated';

// export const Progress_Bar_Loader = () => {
//   const translateX = useSharedValue(-120);
//   const scaleX = useSharedValue(0.6);

//   // start animation once
//   translateX.value = withRepeat(
//     withTiming(320, {
//       duration: 900,
//       easing: Easing.inOut(Easing.ease),
//     }),
//     -1,
//     false,
//   );

//   scaleX.value = withRepeat(
//     withTiming(1, {
//       duration: 450,
//       easing: Easing.inOut(Easing.ease),
//     }),
//     -1,
//     true,
//   );

//   const style = useAnimatedStyle(() => ({
//     transform: [{ translateX: translateX.value }, { scaleX: scaleX.value }],
//   }));

//   return (
//     <View
//       style={{
//         height: 4,
//         overflow: 'hidden',
//         backgroundColor: '#0ecb8120',
//         borderRadius: 4,
//       }}
//     >
//       <Animated.View
//         style={[
//           {
//             width: '35%',
//             height: '100%',
//             backgroundColor: '#0ecb81',
//             borderRadius: 4,
//           },
//           style,
//         ]}
//       />
//     </View>
//   );
// };

import { LinearGradient } from 'expo-linear-gradient';
import { View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

export const Progress_Bar_Loader = () => {
  const translateX = useSharedValue(-150);

  translateX.value = withRepeat(
    withTiming(350, {
      duration: 800,
      easing: Easing.linear,
    }),
    -1,
    false,
  );

  const style = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  return (
    <View
      style={{
        height: 4,
        backgroundColor: '#0ecb8120',
        overflow: 'hidden',
        borderRadius: 4,
      }}
    >
      <Animated.View
        style={[
          {
            width: '50%',
            height: '100%',
          },
          style,
        ]}
      >
        <LinearGradient
          colors={['transparent', '#0ecb81', 'transparent']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{ flex: 1 }}
        />
      </Animated.View>
    </View>
  );
};
