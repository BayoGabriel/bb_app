import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { amount_bills_review_modal_builder_styles } from '@/styles/components_styles/modal_builder_styles/amount_bills_review_modal_builder_styles';
import { View } from 'moti';
import React, { Fragment } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Slide_From_Down_Modal from '../modals/Slide_From_Down_Modal';
import App_Text from '../ui/Text';
// manage_user_screen_modal_props

type ActionItem = {
  label: string;
  icon: React.ReactNode;
  onPress?: () => void;
  color?: string;
};

type Props = {
  modalRef: any;
  title?: string;
  actions: ActionItem[];
  onDismiss: () => void;
  size?: string[];
};

const Manage_User_Screen_Modal = ({
  modalRef,
  title = 'More Details',
  actions,
  onDismiss,
  size = ['25%'],
}: Props) => {
  return (
    <Fragment>
      <Slide_From_Down_Modal
        ref={modalRef}
        onDismiss={onDismiss}
        size={['25%']}
        indicator_slide={'close'}
        enableDynamicSizing={false}
        modalStyle={
          amount_bills_review_modal_builder_styles.modal_wrapper_content
        }
        backgroundStyle={amount_bills_review_modal_builder_styles.modal_wrapper}
        containerStyle={amount_bills_review_modal_builder_styles.ComponentStyle}
      >
        <View style={{ gap: SIZES.lminiSmall, width: '100%' }}>
          {/* Title */}
          <App_Text
            title={title}
            style={[
              modalStyles.title,
              {
                borderBottomWidth: 1,
                borderBottomColor: COLORS.borderColor,
                textAlign: 'center',
              },
            ]}
          />

          {/* Actions */}
          <View style={{ gap: SIZES.xLarge }}>
            {actions.map((item, index) => (
              <Pressable
                key={index}
                onPress={item.onPress}
                style={modalStyles.actionRow}
              >
                <View style={modalStyles.icon}>{item.icon}</View>

                <App_Text
                  title={item.label}
                  style={[
                    modalStyles.text,
                    { color: item.color || COLORS.midnightBlue },
                  ]}
                />
              </Pressable>
            ))}
          </View>
        </View>
      </Slide_From_Down_Modal>
    </Fragment>
  );
};

export default Manage_User_Screen_Modal;

const modalStyles = StyleSheet.create({
  title: {
    paddingBottom: SIZES.large,
    fontSize: SIZES.xmedium,
    fontWeight: '600',
    color: COLORS.greyBlue,
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SIZES.lminiSmall,
  },

  icon: {
    width: SIZES.xmLarge,
    height: SIZES.xmLarge,
  },

  text: {
    fontSize: SIZES.medium,
    fontWeight: '500',
  },
});
