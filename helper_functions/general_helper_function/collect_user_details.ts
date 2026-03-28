import { BottomSheetModal } from '@gorhom/bottom-sheet';

export const collect_user_details = (
  details: any,
  contactModalRef: React.RefObject<BottomSheetModal>,
  errorModalRef: React.RefObject<BottomSheetModal>,
  setErrorState: (x: any) => void,
  setValue: (value: string) => void,
) => {
  if (details?.phoneNumbers) {
    contactModalRef.current?.close();

    const value = details?.phoneNumbers
      ? details?.phoneNumbers[0]?.number?.split(' ')?.join('')?.startsWith('+')
        ? `0${details?.phoneNumbers[0]?.number?.slice(4)?.split(' ')?.join('')}`
        : details?.phoneNumbers[0]?.number?.split(' ')?.join('')
      : '';

    // setTimeout(() => {
    setValue(value);
    // }, 800)

    return value;
  } else {
    contactModalRef.current?.close();

    setErrorState({
      status: 'Error Processing Request',
      description:
        'It looks like the contact you selected doesn’t have a phone number associated with their profile. Please choose another contact with a valid number or manually enter the number to proceed.',
      error: true,
    });

    errorModalRef.current.expand();

    return '';
  }
};
