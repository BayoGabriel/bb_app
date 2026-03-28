import * as Clipboard from 'expo-clipboard';

export default async function trim_copy_paste_numbers() {
  const pastedPhoneNumber = await Clipboard.getStringAsync();
  const pastedPhoneNumberTimmed =
    pastedPhoneNumber.length >= 15
      ? '0' + pastedPhoneNumber.split(' ').join('').slice(-10)
      : pastedPhoneNumber.split(' ').join('');
  const isNumber = !isNaN(parseInt(pastedPhoneNumber));
  if (isNumber && pastedPhoneNumberTimmed.length == 11)
    return pastedPhoneNumberTimmed;
  else return null;
}
