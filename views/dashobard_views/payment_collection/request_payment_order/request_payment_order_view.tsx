import Body_Container from "@/layouts/Body_Container";
import { Fragment } from "react";

const request_payment_order_view = () => {
  return (
    <Fragment>
      <Body_Container
        navTitle="Payment Request"
        app_bar_main_Styles={bills_first_screen_styles.app_bar_main_Styles}
        MainContainer={styles.container}
      />
    </Fragment>
  );
};

export default request_payment_order_view;
