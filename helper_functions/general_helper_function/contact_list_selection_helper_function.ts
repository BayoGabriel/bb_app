import {
  contact_account_props,
  contact_props,
} from '@/types/general_types/general_type';

export const handle_select_contact_helper = ({
  details,
  collect_user_details,
  contactModalRef,
  errorModalRef,
  setStatus,
  set_phone_number,
  SelectNetwork,
  services,
}: contact_props) => {
  // Collect the user details
  const value = collect_user_details(
    details,
    contactModalRef,
    errorModalRef,
    setStatus,
    set_phone_number,
  );

  // If value is valid, select the network based on the services
  if (value) {
    SelectNetwork(value, services);
  }
};

export const handle_select_account_contact_helper = ({
  details,
  collect_user_details,
  contactModalRef,
  errorModalRef,
  setStatus,
  select_account,
}: contact_account_props) => {
  // Collect the user details
  const value = collect_user_details(
    details,
    contactModalRef,
    errorModalRef,
    setStatus,
    select_account,
  );
};
