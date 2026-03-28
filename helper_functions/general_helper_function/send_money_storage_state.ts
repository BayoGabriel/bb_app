export const sendMoneyStoreState = async (
  storage: any,
  recentStore: (data: any) => Promise<void>,
  params: any,
) => {
  if (params?.type === 'FacePay') {
    return;
  }

  if (!storage || storage?.length <= 0) {
    await recentStore([params]);
  } else {
    const stored = storage.find(
      (item: any) => item?.receiverAccount === params?.receiverAccount,
    );

    if (!stored) {
      await recentStore([params, ...storage.slice(0, 9)]);
    }
  }
};

export const send_International_Money_Store_State = async (
  storage: any,
  recentStore: (data: any) => Promise<void>,
  data: any,
) => {
  const newEntry = { ...data };

  if (!storage) {
    await recentStore([newEntry]);
  } else {
    const stored = storage.find(
      (item: any) => item?.bankAccount === newEntry?.bankAccount,
    );

    if (!stored) {
      await recentStore([newEntry, ...storage.slice(0, 9)]);
    }
  }
};
