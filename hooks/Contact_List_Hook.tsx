import * as Contacts from 'expo-contacts';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';

const Contact_List_Hook = () => {
  const [contacts, setContacts] = useState<any>([]);
  const [hasPermission, setHasPermission] = useState<boolean>(false);
  const [isLoadings, setisLoadings] = useState<boolean>(false);

  const grant_access = async () => {
    const { status } = await Contacts.requestPermissionsAsync();
    setHasPermission(status === 'granted');
  };

  useEffect(() => {
    grant_access();
  }, []);

  useFocusEffect(
    useCallback(() => {
      grant_access();
    }, [isLoadings])
  );

  const getContacts = async () => {
    console.log(isLoadings, hasPermission, 'joshua ejike');
    if (!isLoadings && hasPermission) {
      setisLoadings(true);
      const { status } = await Contacts.requestPermissionsAsync();

      console.log(status, 'status____status');

      if (status === 'granted') {
        try {
          const { data } = await Contacts.getContactsAsync({
            sort: 'firstName',
          });

          // console.log(data, 'data___data___-data');

          setContacts(data);
        } catch (error) {
        } finally {
          setisLoadings(false);
        }
      } else {
        setisLoadings(false);
      }
    } else {
      grant_access();
    }
  };

  return { contacts, getContacts, isLoadings };
};

export default Contact_List_Hook;
