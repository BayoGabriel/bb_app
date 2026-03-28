import { useContacts } from '@/contexts/general_context/contact_list_context';
import { useMemo } from 'react';

const get_contact_list_model = () => {
  const { contacts, getContacts, isLoading } = useContacts();

  console.log(contacts, 'Contact_List_Hook');

  // Return all necessary values for the hook
  return useMemo(
    () => ({
      contacts,
      getContacts,
      isLoading,
    }),
    [contacts, isLoading]
  );
};

export default get_contact_list_model;
