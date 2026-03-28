import Send_Amount_Recipient_Account from '@/components/widget/Send_Amount_Recipient_Account';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { beneficiary_indicator_styles } from '@/styles/components_styles/modal_builder_styles/beneficiary_indicator_styles';
import { beneficiary_modal_builder_props } from '@/types/components_types/modal_type';
import React, { Fragment } from 'react';
import { View } from 'react-native';
import { Progress_Bar_Loader } from '../loaders/Progress_Bar_Loader';
import App_Toggle from '../ui/buttons/App_Toggle';
import App_Button from '../ui/buttons/Button';
import App_Text from '../ui/Text';

const Beneficiary_Modal_Builder: React.FC<beneficiary_modal_builder_props> = ({
  showTextImage = true,
  icon,
  accountName,
  accountDetails,
  toggleEnabled = false,
  onToggleChange,
  onCancel,
  onConfirm,
  containerStyle,
  loader,
}) => {
  return (
    <Fragment>
      <Send_Amount_Recipient_Account
        showTextImage={showTextImage}
        icon={icon}
        accountName={accountName}
        accountDetails={accountDetails}
        contentDetailsWrapperStyles={
          beneficiary_indicator_styles.contentDetailsWrapperStyles
        }
        contentDetailsTextOne={
          beneficiary_indicator_styles.contentDetailsTextOne
        }
        contentDetailsTextTwo={
          beneficiary_indicator_styles.contentDetailsTextTwo
        }
      />

      {!toggleEnabled && (
        <View style={[beneficiary_indicator_styles.content, containerStyle]}>
          {loader && <Progress_Bar_Loader />}

          {/* Save beneficiary row */}
          <View style={beneficiary_indicator_styles.beneficiary}>
            <App_Text
              style={{ fontSize: SIZES.miniSmall, fontWeight: '400' }}
              title="Save beneficiary"
            />
            <View>
              <App_Toggle
                isEnabled={toggleEnabled}
                toggleSwitch={onToggleChange}
              />
            </View>
          </View>
        </View>
      )}

      {/* Action buttons */}
      <View style={beneficiary_indicator_styles.buttonRow}>
        <View style={{ width: '48%' }}>
          <App_Button
            style={{ backgroundColor: COLORS.buttonFaintBGColor }}
            title="Cancel"
            onPress={onCancel}
            titleColor="#000"
          />
        </View>

        <View style={{ width: '48%' }}>
          <App_Button
            style={{ backgroundColor: COLORS.primaryBlack }}
            title="Confirm"
            onPress={onConfirm}
          />
        </View>
      </View>
    </Fragment>
  );
};

export default Beneficiary_Modal_Builder;
