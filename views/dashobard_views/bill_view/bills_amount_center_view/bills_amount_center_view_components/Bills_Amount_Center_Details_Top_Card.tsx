import { Network_Loader_Icons } from '@/components/ui/Network_Icon_Loader';
import { Power_Loader_Icons } from '@/components/ui/Power_Icon_Loader';
import { Tv_Icon_Loader } from '@/components/ui/TvIconLoader';
import App_Image_With_Content from '@/components/widget/App_Image_With_Content';
import { bills_airtime_amount_payment_screen_styles } from '@/styles/dashboard_styles/dashboard_bills_styles/bills_airtime_amount_payment_screen';
import React, { Fragment } from 'react';
import { View } from 'react-native';

const Bills_Amount_Center_Details_Top_Card = ({ params }: any) => {
  return (
    <Fragment>
      <View style={bills_airtime_amount_payment_screen_styles.contentState}>
        <View
          style={bills_airtime_amount_payment_screen_styles.contentStateMinor}
        >
          <App_Image_With_Content
            icon={
              params?.serviceCategory === 'tv-subscription' ? (
                <Tv_Icon_Loader intialValue={params.serviceID} />
              ) : params?.serviceCategory === 'electricity-bill' ? (
                <Power_Loader_Icons intialValue={params?.image_state} />
              ) : (
                <Network_Loader_Icons intialValue={params.image_state} />
              )
            }
            textImage={true}
            image={params.image_state}
            title={params?.inputedNumber?.toString()}
            content={`${params?.title
              ?.toString()
              .toUpperCase()}-${params?.serviceCategory
              ?.toString()
              ?.toUpperCase()}`}
            contentDetailsWrapper={{
              justifyContent: 'center',
              alignItems: 'center',
            }}
          />
        </View>
      </View>
    </Fragment>
  );
};

export default Bills_Amount_Center_Details_Top_Card;
