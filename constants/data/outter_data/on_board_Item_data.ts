import { BILL_GIF, SUCCESS_GIF } from '@/assets';
import { on_boarding_data_type } from '@/types/general_types/general_type';

export const on_board_item_data: on_boarding_data_type[] = [
  {
    id: 1,
    animation: SUCCESS_GIF,
    text: 'Create and Manage Multiple Businesses',
    textSub: '',
    description:
      'Efficiently manage data, airtime, TV cable, and electricity payments through Bold.',
    // text: 'Jerry is the best product designer ever',
    textColor: '#005b4f',
    // backgroundColor: '#ffa3ce',
    backgroundColor: 'white',
  },
  {
    id: 2,
    animation: SUCCESS_GIF,
    text: 'Send and Receive Payments ',
    textSub: '',
    description:
      'Transfer money seamlessly between bank accounts, in bulk, or between Boldswitch accounts.',
    // text: 'Josh does his backend like he loves Hanatu',
    textColor: '#005b4f',
    // textColor: '#1e2169',
    backgroundColor: 'white',
    // backgroundColor: '#EEFFDE',
    // backgroundColor: '#bae4fd',
  },
  {
    id: 3,
    animation: BILL_GIF,
    text: 'Generate and Use Virtual Cards',
    textSub: '',
    description:
      'Unlock global spending with your Boldswitch card, plus access other convenient services.',
    // text: 'Malik sabi frontend die',
    textColor: '#005b4f',
    // textColor: '#F15937',
    backgroundColor: 'white',
    // backgroundColor: '#faeb8a',
  },
  {
    id: 4,
    animation: BILL_GIF,
    text: 'Track Finances with Detailed Insights',
    textSub: '',
    description:
      'Unlock global spending with your Boldswitch card, plus access other convenient services.',
    // text: 'Malik sabi frontend die',
    textColor: '#005b4f',
    // textColor: '#F15937',
    backgroundColor: 'white',
    // backgroundColor: '#faeb8a',
  },
];

export default on_board_item_data;
