import Body_Container from '@/layouts/Body_Container';
import { bills_first_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_first_screen_styles';
import React, { Fragment } from 'react';
import { useWindowDimensions } from 'react-native';
import Payment_Screen_Skeleton from './Scan_Payment_Screen_Skeleton';

const Scan_To_Pay_Loader_View = () => {
  const { height } = useWindowDimensions();

  return (
    <Fragment>
      <Body_Container
        navTitle="Scan and Pay"
        app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
        MainContainer={bills_first_screen_styles.mainContainer_Style}
        children={
          // <View
          //   style={[
          //     scan_to_pay_styles.mainContainer_Loader,
          //     { height: height * 0.8 },
          //   ]}
          // >
          //   <Chase size={48} color={COLORS.RareBlue}></Chase>
          // </View>
          <Payment_Screen_Skeleton />
        }
      />
    </Fragment>
  );
};

export default Scan_To_Pay_Loader_View;
