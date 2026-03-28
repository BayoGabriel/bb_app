export const logout_update_storage_and_navigate = async (
  getItem: any,
  setItem: any,
  router: any,
  navigateTo: string,
  text: string,
  setLoaderMessage?: (x: string) => void,
  logoutRef?: React.RefObject<any>
) => {
  const storedData = await getItem();

  delete storedData.token;
  delete storedData.accountNumber;
  delete storedData.companyID;
  delete storedData.firstName;
  delete storedData.lastName;

  await setItem({ ...storedData, isLoggedIn: false, indicator: text });

  //   router.dismissAll();
  router.replace(navigateTo);

  if (text === 'login') {
    logoutRef?.current?.close();

    setLoaderMessage?.('');
  }
};
