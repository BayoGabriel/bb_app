import { logout_app_2 } from '@/styles/components_styles/widget_styles/logout_app_2';
import { logout_app_type } from '@/types/components_types/widget_type';
import { Fragment } from 'react';
import { TouchableOpacity } from 'react-native';
import Row_Label from '../widget/RowLabel';

const Logout_App_2 = ({ setOpenLogout }: logout_app_type) => {
  return (
    <Fragment>
      <TouchableOpacity
        style={logout_app_2.listItemStyle}
        onPress={() => setOpenLogout(true)}
      >
        <Row_Label title={'Log Out'} let_icon={false} />
      </TouchableOpacity>
    </Fragment>
  );
};

export default Logout_App_2;
