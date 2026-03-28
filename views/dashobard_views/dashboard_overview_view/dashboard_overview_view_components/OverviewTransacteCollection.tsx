import dashboard_overview_model from '@/api/models/dashboard_model/dashboard_outer_layout_model/dashboard_overview_model';
import Skeleton from '@/components/shared/Skeleton';
import Text_And_Icon_Circle_Button from '@/components/ui/buttons/TextAndIconInCircle';
import { over_view_first_layer_screen } from '@/constants/data/dashboard_data/overview_data';
import { overview_index_styles } from '@/styles/dashboard_styles/OverviewIndexStyles';
import React, { Fragment } from 'react';
import { useWindowDimensions, View } from 'react-native';

const Overview_Transact_Collection = () => {
  const { height } = useWindowDimensions();
  const { handleOpenSendMoneyModalRef, default_company, account, isLoading } =
    dashboard_overview_model();

  return (
    <Fragment>
      <View
        style={[
          overview_index_styles.rowContainer,
          { marginBottom: height <= 667 ? 10 : 10 },
        ]}
      >
        <View style={overview_index_styles.rowSpaceBetween}>
          {isLoading ? (
            <Skeleton width={'100%'} height={100} />
          ) : (
            account &&
            default_company?.accessLevel?.toLowerCase() !== 'employee' &&
            over_view_first_layer_screen.map((item, index) => (
              <Text_And_Icon_Circle_Button
                key={index}
                icon={item.icon}
                label={item.name}
                textImage
                innerContainerStyle={overview_index_styles.innerContainerStyle}
                onPress={
                  item.name === 'Withdraw'
                    ? () => handleOpenSendMoneyModalRef()
                    : item.route
                }
              />
            ))
          )}
        </View>
      </View>
    </Fragment>
  );
};

export default Overview_Transact_Collection;
