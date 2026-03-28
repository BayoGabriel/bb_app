import * as Contacts from 'expo-contacts';
import React, { createContext, useContext, useEffect, useState } from 'react';

type ContactContextType = {
  contacts: any[];
  getContacts: () => Promise<void>;
  isLoading: boolean;
  hasPermission: boolean;
};

const ContactContext = createContext<ContactContextType | null>(null);

export const Contact_List_Provider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [contacts, setContacts] = useState<any[]>([]);
  const [hasPermission, setHasPermission] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Contacts.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const getContacts = async () => {
    if (!hasPermission || isLoading) return;

    setIsLoading(true);

    try {
      const { data } = await Contacts.getContactsAsync({
        sort: Contacts.SortTypes.FirstName,
      });
      setContacts(data);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ContactContext.Provider
      value={{ contacts, getContacts, isLoading, hasPermission }}
    >
      {children}
    </ContactContext.Provider>
  );
};

export const useContacts = () => {
  const ctx = useContext(ContactContext);
  if (!ctx)
    throw new Error('useContacts must be used inside Contact_List_Provider');
  return ctx;
};
