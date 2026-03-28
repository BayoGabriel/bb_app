import {
  ABA_BILLS,
  ABUJA_BILLS,
  DEFAULT_POWER_BILLS,
  EKO_BILLS,
  ENUGU_BILLS,
  IBEDC_BILLS,
  IKEJA_BILLS,
  JOS_BILLS,
  KADUNA_BILLS,
  KANO_BILLS,
  MAJOR_9MOBILE,
  MAJOR_AIRTEL,
  Major_DSTV,
  MAJOR_GLO,
  Major_GOTV,
  MAJOR_MTN,
  MAJOR_OTHER_NETWORK,
  Major_SHOWMAX,
  MAJOR_SMILE,
  MAJOR_SPECTRANET,
  Major_STARTIMES,
  Major_TV,
  YOLA_BILLS,
} from '@/assets';

export const network_icons = [
  { name: 'mtn', image: MAJOR_MTN },
  { name: 'airtel', image: MAJOR_AIRTEL },
  { name: 'glo', image: MAJOR_GLO },
  { name: 'etisalat', image: MAJOR_9MOBILE },
  { name: 'smile', image: MAJOR_SMILE },
  { name: 'Spectranet', image: MAJOR_SPECTRANET },
  { name: 'others', image: MAJOR_OTHER_NETWORK },
];

export const power_icons = [
  { name: 'abuja electricity', image: ABUJA_BILLS },
  { name: 'ikeja electricity', image: IKEJA_BILLS },
  { name: 'enugu electricity', image: ENUGU_BILLS },
  { name: 'eko electricity', image: EKO_BILLS },
  { name: 'ibadan electricity', image: IBEDC_BILLS },
  { name: 'jos electricity', image: JOS_BILLS },
  { name: 'kano electricity', image: KANO_BILLS },
  { name: 'aba electricity', image: ABA_BILLS },
  { name: 'kaduna electricity', image: KADUNA_BILLS },
  { name: 'yola electricity', image: YOLA_BILLS },
  { name: 'others', image: DEFAULT_POWER_BILLS },
];

export const tv_icons = [
  { name: 'dstv', image: Major_DSTV },
  { name: 'gotv', image: Major_GOTV },
  { name: 'startimes', image: Major_STARTIMES },
  { name: 'showmax', image: Major_SHOWMAX },
  { name: 'others', image: Major_TV },
];
