import scan_to_pay_prepare_data_model from '@/api/models/dashboard_model/collect_payment_model/scan_and_pay_prepare_data_model';
import React, { Fragment } from 'react';
import Scan_To_Pay_First_View from './Scan_To_Pay_First_View';
import Scan_To_Pay_Loader_View from './Scan_To_Pay_Loader_View';
import Scan_To_Pay_Modal from './Scan_To_Pay_Modal';

const Scan_To_Pay_Main_View_Screen = () => {
  const { loaderDataState } = scan_to_pay_prepare_data_model();

  return (
    <Fragment>
      {loaderDataState ? (
        <Scan_To_Pay_Loader_View />
      ) : (
        <Scan_To_Pay_Modal>
          <Scan_To_Pay_First_View />
        </Scan_To_Pay_Modal>
      )}
    </Fragment>
  );
};

export default Scan_To_Pay_Main_View_Screen;
