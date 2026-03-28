import {
  Analysis_State_Icon,
  Business_State_Icon,
  Collect_Icon,
  PDF,
  Select_Pic,
  Withdraw_Icon,
} from '@/assets';
import { Pay_Bill_Icon } from '@/assets/svgs/Pay_Bill_Icon';
import { router } from 'expo-router';

export const qr_code_menu = [
  {
    title: 'Scan and pay',
    tag: 'Use your camera to scan a payment code',
    // icon: IMAGES.QrScanner,
    nav: false,
    route: '',
  },
  {
    title: 'My QR code',
    tag: 'Show your QR code to receive payments',
    // icon: IMAGES.QrScanDetails,
    nav: true,
    press: () => {
      // route: Routes.QR_CODE_SCREEN,
    },
  },
];

export const to_do_menu = [
  {
    // topIcon: IMAGES.overviewVerifyIcon,
    title: 'Verify your Identity',
    // bottomIcon: IMAGES.overviewCricleRightIcon,
    // route: () => router.push('/Auth/ForgotPassword/ConfirmPasscode'),
  },
  {
    // topIcon: IMAGES.overviewBiometricsIcon,
    title: 'Enable Biometrics',
    // bottomIcon: IMAGES.overviewCricleRightIcon,
    // route: () => router.push('/Auth/ForgotPassword/ConfirmPasscode'),
  },
];

export const over_view_first_layer_screen = [
  {
    icon: Collect_Icon,
    name: 'Collect',
    route: () => router.push('/dashboard/payment_collection'),
    bool: true,
  },
  {
    icon: Withdraw_Icon,
    name: 'Withdraw',
    route: () => router.push('/dashboard/send_money/Send_To_Bold'),
    bool: true,
  },
  {
    icon: Pay_Bill_Icon,
    name: 'Pay Bills',
    route: () => {
      router.push('/dashboard/bills');
    },
    bool: false,
  },
];

export const overview_card_data = [
  {
    title: 'My Business',
    navigateTo: () => router.push('/dashboard/profile/business_management'),
    image: Business_State_Icon,
    hasIcon: false,
    style: '100%',
  },
  {
    title: 'Analytics',
    navigateTo: () => router.push('/dashboard/analytics'),
    image: Analysis_State_Icon,
    hasIcon: false,
  },
];

export const overview_card_transaction_data = [
  {
    title: 'Collect Payment',
    navigateTo: () => router.push('/dashboard/payment_collection'),
    image: Collect_Icon,
    hasIcon: false,
    style: '100%',
  },
  {
    title: 'Analytics',
    navigateTo: () => router.push('/dashboard/analytics'),
    image: Analysis_State_Icon,
    hasIcon: false,
  },
];

export const history_tab_array = [
  { title: 'transaction', content: 'Transaction History' },
  { title: 'pos', content: 'POS History' },
];

export const boldswitch_transfer_tab_array = [
  { title: 'personal', content: 'Personal' },
  { title: 'business', content: 'Business' },
];

export const TRANSACTION_SHARE_PART = [
  {
    title: 'pdf',
    image: PDF,
  },
  {
    title: 'image',
    image: Select_Pic,
  },
];
