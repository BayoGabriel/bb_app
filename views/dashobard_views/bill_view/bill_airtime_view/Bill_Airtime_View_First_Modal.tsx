import dashboard_bills_network_model from '@/api/models/dashboard_model/dashboard_bills_model/dashboard_bills_airtime_network_model';
import Auth_Loader_Error_Wrapper from '@/components/layouts/Auth_Loader_Error_Wrapper';
import Contact_List_General_Modal from '@/components/modals/Contact_List_General_Modal';
import Custom_Bills_Selection_Modal from '@/components/modals/Custom_Bills_Selection_Modal';
import { useContacts } from '@/contexts/general_context/contact_list_context';
import { children_Props } from '@/types/general_types/general_type';
import React, { Fragment, useCallback } from 'react';

const Bill_Airtime_View_First_Modal = ({ children }: children_Props) => {
  const { contacts, isLoading } = useContacts();

  const {
    loaderRef,
    errorModalRef,
    status,
    setStatus,
    airtime_network,
    networkRef,
    set_selected_network,
    contactModalRef,
    selectContactFromContactList,
  } = dashboard_bills_network_model('/open/bill/airtime');

  return (
    <Fragment>
      <Auth_Loader_Error_Wrapper
        loaderRef={loaderRef}
        errorModalRef={errorModalRef}
        status={status}
        setStatus={setStatus}
        loaderText={'getting airtime networks...'}
      >
        {children}
      </Auth_Loader_Error_Wrapper>

      <Custom_Bills_Selection_Modal
        ref={networkRef}
        title={'Select Network'}
        data={airtime_network}
        billsType={'data'}
        ComponentStyle={'43%'}
        HandleItems={useCallback((details) => {
          //   setOnNetworkSelect(true)
          set_selected_network({ ...details });
          networkRef.current?.close();
          //   setOnNetworkSelect(false)
        }, [])}
      />

      <Contact_List_General_Modal
        contactModalRef={contactModalRef}
        contacts={contacts}
        collectUserDetails={selectContactFromContactList}
        isLoading={isLoading}
      />
    </Fragment>
  );
};

export default Bill_Airtime_View_First_Modal;
