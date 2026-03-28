export const biometric_update_storage_and_navigate = async (
  getItem: any,
  setItem: any,
  router: any,
  navigateTo: string,
  text: string
) => {
  if (text === 'biometric') {
    const storedData = await getItem();

    const storage = {
      ...storedData,
      biometric: storedData?.hasOwnProperty('biometric')
        ? storedData?.biometric
        : true,
    };

    await setItem(storage);
  }

  router.push(navigateTo);
};
