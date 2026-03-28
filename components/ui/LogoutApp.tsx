import { logout_app_ui_styles } from '@/styles/components_styles/ui_styles/logout_app_ui_styles';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import App_Text from './Text';

interface LogoutAppType {
  logoutModalRef?: any;
}

const Logout_App = ({ logoutModalRef }: LogoutAppType) => {
  return (
    <>
      <TouchableOpacity
        style={logout_app_ui_styles.listItemStyle}
        onPress={() => logoutModalRef.current?.present()}
      >
        <App_Text title={'Logout'} style={logout_app_ui_styles.logoutText} />
        {/* <RowLabel title={'Log Out'} icon={IMAGES.logOutIcon} /> */}
      </TouchableOpacity>
    </>
  );
};

export default Logout_App;
