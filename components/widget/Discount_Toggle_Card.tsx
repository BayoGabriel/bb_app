import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { discount_toggle_card_props } from '@/types/components_types/widget_type';
import React from 'react';
import { View } from 'react-native';
import { Progress_Bar_Loader } from '../loaders/Progress_Bar_Loader';
import App_Toggle_Switcher from './AppToggleSwitcher';
import { Discount_Application_Icon_Click } from './Discount_Application';

const Discount_Toggle_Card: React.FC<discount_toggle_card_props> = ({
  isLoading,
  image,
  title,
  discount,
  setDiscount,
  onRefetch,
  image_value,
}) => {
  return (
    <View style={{ width: '100%' }}>
      {isLoading && <Progress_Bar_Loader />}
      <Discount_Application_Icon_Click
        ApplyImage={image}
        image_value={image_value}
        title={title}
        widget={
          <View
            style={amount_bills_review_modal_builder_styles.containersDelete}
          >
            <App_Toggle_Switcher
              isEnabled={discount}
              toggleSwitch={() =>
                discount ? setDiscount?.(!discount) : onRefetch?.()
              }
            />
          </View>
        }
        deletes={true}
        deleteContainerStyle={
          amount_bills_review_modal_builder_styles.deleteContainerStyleForDelete
        }
      />
    </View>
  );
};

export default Discount_Toggle_Card;

// const styles = StyleSheet.create({
//   toggleWrapper: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'flex-end',
//   },
//   deleteContainer: {
//     marginLeft: 10,
//   },
// });
