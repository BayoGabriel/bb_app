import dashboard_overview_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_overview_model';
import Skeleton from '@/components/shared/Skeleton';
import Text_Card from '@/components/ui/Text_Card';
import {
  overview_card_data,
  overview_card_transaction_data,
} from '@/constants/data/dashboard_data/overview_data';
import { overview_list_style } from '@/styles/dashboard_styles/overview_list_styles';
import React, { Fragment } from 'react';
import { Text, View } from 'react-native';

const Overview_List = () => {
  const { companyID, verifyNowRef, default_company, account, isLoading } =
    dashboard_overview_model();

  return (
    <Fragment>
      <Text style={overview_list_style.recentStyle}>{'Manage Business'}</Text>
      <View
        style={{
          width: '100%',
          flexDirection: 'row',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
        }}
      >
        {isLoading ? (
          <Skeleton width={'100%'} height={100} />
        ) : account &&
          default_company?.accessLevel?.toLowerCase() !== 'employee' ? (
          overview_card_data.map((card: any, index) => (
            <Text_Card
              key={index}
              containerStyle={overview_list_style.containerStyle}
              descriptionStyle={overview_list_style?.description}
              descriptiontitle={overview_list_style.descriptionAmountStyle}
              descriptionAmountStyle={overview_list_style.descriptiontitle}
              image={card.image}
              detailsContent={overview_list_style.detailsContent}
              hasIcon={card.hasIcon}
              hasImage={true}
              title={card.title}
              content={card?.content}
              imageStyle={overview_list_style.image}
              onpress={
                card.title === 'Analytics' && !companyID
                  ? () => {
                      // router.push('/dashboard/profile/profile_verification');
                      verifyNowRef.current?.present();
                    }
                  : card.navigateTo
              }
              imageContainerStyle={{ width: 35, height: 35 }}
            />
          ))
        ) : (
          overview_card_transaction_data?.map((card: any, index) => (
            <Text_Card
              key={index}
              containerStyle={overview_list_style.containerStyle}
              descriptionStyle={overview_list_style?.description}
              descriptiontitle={overview_list_style.descriptionAmountStyle}
              descriptionAmountStyle={overview_list_style.descriptiontitle}
              image={card.image}
              detailsContent={overview_list_style.detailsContent}
              hasIcon={card.hasIcon}
              hasImage={true}
              title={card.title}
              content={card?.content}
              imageStyle={overview_list_style.image}
              onpress={
                card.title === 'Analytics' && !companyID
                  ? () => {
                      // router.push('/dashboard/profile/profile_verification');
                      verifyNowRef.current?.present();
                    }
                  : card.navigateTo
              }
              imageContainerStyle={{ width: 35, height: 35 }}
            />
          ))
        )}
      </View>
    </Fragment>
  );
};

export default Overview_List;
