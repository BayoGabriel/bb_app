import { Back_Arrow, Message_Icon } from '@/assets';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { app_bar_styles } from '@/styles/components_styles/app_bar_styles';
import { top_bar_inteface } from '@/types/components_types/shared_types';
import { useNavigation } from '@react-navigation/native';
import { MotiView } from 'moti';
import { Fragment } from 'react';
import { Image, View } from 'react-native';
import { moderateScale } from 'react-native-size-matters';
import App_Text from '../ui/Text';
import Circle_Button from '../widget/Circle_Button';
import Profile_Badge_Button from '../widget/Profile_Badge_Button';
import Skeleton from './Skeleton';

const App_Bar = ({
  leadingIcon,
  title,
  titleAdditional,
  trailingIcon,
  IconTrail,
  trailingOnPress,
  style,
  hideTrailing = true,
  profileImage,
  prifile_with_image,
  ProfileIcon,
  onPressable,
  Badge,
  counter,
  custom,
  customView,
  titleStyle,
  memberShipLevel,
  functions_id,
  num = 1,
  remove_go_back = true,
  back_arrow = Back_Arrow,
  right_component = true,
  closing,
  onPress,
}: top_bar_inteface) => {
  const navigation = useNavigation();

  const userData = {};

  return (
    <MotiView
      style={[app_bar_styles.barStyle, style]}
      // from={{ opacity: 0, translateY: 50 }}
      // animate={{ opacity: 1, translateY: 0 }}
      // transition={{ delay: 200 }}
    >
      {remove_go_back && (
        <View style={app_bar_styles.rowSpace}>
          {!leadingIcon ? (
            <>
              {!userData ? (
                <Skeleton width={'80%'} height={40} />
              ) : (
                <Profile_Badge_Button
                  prifile_with_image={prifile_with_image}
                  ProfileIcon={ProfileIcon}
                  onPress={onPressable}
                  profileImage={profileImage}
                  memberShipLevel={memberShipLevel}
                  titleAdditional={titleAdditional}
                />
              )}
            </>
          ) : closing ? (
            <Circle_Button
              function={true}
              icon={back_arrow}
              width={moderateScale(40)}
              height={moderateScale(40)}
              size={moderateScale(20)}
              onPress={onPress}
            />
          ) : (
            <Circle_Button
              function={true}
              icon={back_arrow}
              width={moderateScale(40)}
              height={moderateScale(40)}
              size={moderateScale(20)}
              onPress={() => navigation.goBack()}
            />
          )}
        </View>
      )}
      {title && (
        <App_Text
          title={title}
          style={[
            {
              fontSize: SIZES.xmedium,
              textAlign: 'center',
              fontWeight: '600',
              color: COLORS.midnightBlue,
            },
            titleStyle,
          ]}
        />
      )}

      {right_component && (
        <>
          {hideTrailing ? (
            !trailingIcon ? (
              <Circle_Button
                function
                icon={Message_Icon}
                width={moderateScale(40)}
                height={moderateScale(40)}
                size={moderateScale(20)}
                counter={counter}
                Badge={Badge}
                onPress={trailingOnPress}
                backgroundColor={COLORS.white}
              />
            ) : (
              <Circle_Button
                // icon={IMAGES.moreIcon}
                width={moderateScale(40)}
                height={moderateScale(40)}
                size={moderateScale(20)}
              />
            )
          ) : IconTrail ? (
            <>
              {functions_id ? (
                <IconTrail num={num} />
              ) : (
                <Image source={IconTrail} style={app_bar_styles.IconStyle} />
              )}
            </>
          ) : custom ? (
            <Fragment>{customView}</Fragment>
          ) : (
            <View style={app_bar_styles.hideIcon} />
          )}
        </>
      )}
    </MotiView>
  );
};

export default App_Bar;
