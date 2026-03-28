// import IMAGES from 'constants/images'

import {
  DRIVERS_ID,
  NIN_ID,
  PASSPORT_ID,
  Select_Image_Icon,
  Take_Photo_Icon,
  VOTERS_ID,
} from '@/assets';

export const ID_SELECTION_TYPE = [
  { title: 'National Identification Number', image: NIN_ID, Ab: 'NIN' },
  { title: 'Driver License', image: DRIVERS_ID, Ab: 'DRIVERS_LICENSE' },
  { title: 'Passport', image: PASSPORT_ID, Ab: 'PASSPORT' },
  { title: 'Voters Card', image: VOTERS_ID, Ab: 'VOTERS_CARD' },
];

export const Photo_Array = [
  { title: 'Take Photo', image: Take_Photo_Icon },
  { title: 'Select Photo', image: Select_Image_Icon },
];

export const UtilityDatas = [
  { title: 'Utillity bill' },
  { title: 'Electricity Bill' },
  { title: 'Bank statement' },
];
