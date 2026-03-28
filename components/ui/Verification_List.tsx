import { verification_styles } from '@/styles/components_styles/ui_styles/verification_list_styles';
import { verification_list_interface } from '@/types/components_types/ui_types';
import { KeyboardAvoidingView, View } from 'react-native';
import App_Text from './Text';

export default function Verification_List({
  title,
  icon,
  Image,
}: verification_list_interface) {
  return (
    // <VerificationList title="Email Address" image={IMAGES.emailIcon} />
    <KeyboardAvoidingView>
      <View style={verification_styles.container}>
        <View style={verification_styles.row}>
          <View style={verification_styles.TextRow}>
            <View style={verification_styles.iconStyle}>
              <Image />
            </View>

            <App_Text title={title} style={verification_styles.titleStyle} />
          </View>
          {icon}
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}
