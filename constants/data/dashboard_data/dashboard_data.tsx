import { B_LOGO, Bult_Transfer_Icon, Default_Bank_Icon } from '@/assets';

export const withdrawal_modal_details: any = [
  {
    title: 'Send to Boldswitch',
    description: 'Transfer to other Boldswitch users.',
    icon: B_LOGO,
    route: 'send_money/Send_To_Bold',
    image: true,
  },
  {
    title: 'Transfer to Other Banks',
    description: 'Send money to other local banks.',
    icon: <Default_Bank_Icon backgroundColor={'#E6EDFD'} />,
    route: 'send_money/Send_To_Other_Banks',
  },
  {
    title: 'Bulk Transfer to Boldswitch',
    description: 'Send money to multiple Boldswitch users.',
    icon: <Bult_Transfer_Icon />,
    route: 'send_money/bulk_transfer',
  },
];

export const transfer_type_details: any = [
  {
    title: 'Personal',
  },
  {
    title: 'Business',
  },
];

export const categories_data = [
  { title: 'All Category', name: '' },
  { title: 'Transfer', name: 'transfer' },
  { title: 'Bill', name: 'bill' },
  { title: 'Card', name: 'card' },
  { title: 'Funding', name: 'funding' },
  { title: 'Cashback', name: 'cashback' },
];

export const status_data = [
  { title: 'All Status', name: '' },
  { title: 'Pending', name: 'pending' },
  { title: 'Proccessing', name: 'processing' },
  { title: 'Completed', name: 'completed' },
  { title: 'Failed', name: 'failed' },
  { title: 'Reversed', name: 'reversed' },
];

export const pos_status_data = [
  { title: 'All Status', name: '' },
  { title: 'Completed', name: 'completed' },
  { title: 'Cancelled', name: 'cancelled' },
  { title: 'Refunded', name: 'refunded' },
  { title: 'Failed', name: 'failed' },
  { title: 'Processing', name: 'processing' },
  { title: 'Pending', name: 'pending' },
];

export const pos_payment_method_data = [
  { title: 'All Method', name: '' },
  { title: 'Qrcode', name: 'qrcode' },
  { title: 'Bank-transfer', name: 'bank-transfer' },
  { title: 'Face-pay', name: 'face-pay' },
  { title: 'Card', name: 'card' },
  { title: 'Pending', name: 'pending' },
];
