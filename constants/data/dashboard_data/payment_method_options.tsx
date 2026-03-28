import { Profile1_Icon, Transfer_Icon } from '@/assets';

export const payment_method_options = [
  {
    title: 'face_pay',
    firsttext: 'Pay with Face',
    secondText: 'Snap Boldswitch user to Pay',
    route: '/dashboard/payment_collection/Face_Pay',
    icon: <Profile1_Icon />,
  },
  {
    title: 'transfer',
    firsttext: 'Collect with Bank Transfer',
    secondText: 'Get paid directly to your account.',
    route: '/dashboard/payment_collection/Bank_Transfer',
    icon: <Transfer_Icon />,
  },
];
