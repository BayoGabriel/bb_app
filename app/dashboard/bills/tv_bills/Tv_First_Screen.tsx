import { Global_Modal_Provider } from '@/contexts/general_context/Use_State_Modal_Hook';
import Bill_Tv_First_Screen_View_Screen from '@/views/dashobard_views/bill_view/bill_tv_screens/bill_tv_frist_screen_view/Bill_Tv_First_Screen_View_Screen';
import Bills_Tv_First_Screen_View_Modal from '@/views/dashobard_views/bill_view/bill_tv_screens/bill_tv_frist_screen_view/Bills_Tv_First_Screen_View_Modal';
import React, { Fragment } from 'react';

const Tv_First_Screen = () => {
  return (
    <Fragment>
      <Global_Modal_Provider>
        <Bills_Tv_First_Screen_View_Modal>
          <Bill_Tv_First_Screen_View_Screen />
        </Bills_Tv_First_Screen_View_Modal>
      </Global_Modal_Provider>
    </Fragment>
  );
};

export default Tv_First_Screen;
