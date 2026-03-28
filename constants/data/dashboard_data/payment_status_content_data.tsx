import {
  ACCOUNT_EXTRACTION_FACE_IMAGE,
  Extract_Indicator_Icon,
  Lock_Indicator_Icon,
  Paste_Transfer_Icon,
  Payment_Failed_Icon,
  Payment_Successful_Icon,
  Processing_Clock,
} from '@/assets';
import { Cancel_Icon_Normal } from '@/assets/svgs/Cancel_Icon_Normal';
import { COLORS } from '@/constants/Colors';

export const payment_status_content_data = (status: string, time?: string) => {
  switch (status) {
    case 'pending':
      return {
        icon: <Paste_Transfer_Icon />,
        title: 'Waiting for scan',
        subtitle: 'QR Code expires in:',
        subtitle1: time,
        color: COLORS.RareBlue,
      };
    case 'cancelled':
      return {
        icon: <Cancel_Icon_Normal />,
        title: 'Payment Cancelled',
        subtitle: 'Transaction could not be completed.',
        // subtitle1: 'Regenerate',
        color: COLORS.midnightBlue,
      };
    case 'refunded':
      return {
        icon: <Cancel_Icon_Normal />,
        title: 'Payment Refunded',
        subtitle: 'Refund has been successfully processed.',
        // subtitle1: 'Regenerate',
        color: COLORS.midnightBlue,
      };
    case 'processing':
      return {
        icon: <Processing_Clock />,
        title: 'Payment Processing',
        subtitle: 'Awaiting Payment Confirmation',
        color: '#FF9500',
      };
    case 'failed':
      return {
        icon: <Payment_Failed_Icon />,
        title: 'Payment Failed',
        subtitle: 'Payment Unsuccessful',
        color: '#FF4D4D',
      };
    case 'completed':
      return {
        icon: <Payment_Successful_Icon />,
        title: 'Payment Successful',
        subtitle: 'Payment Confirmation',
        color: '#00B777',
      };
    default:
      return null;
  }
};

export const account_extraction_datails = [
  // {
  //   title: 'Extract Account',
  //   icon: Extract_Indicator_Icon,
  //   description:
  //     'Easily snap a photo of account details when making a purchase at a store',
  //   image: true,
  //   image_content: ACCOUNT_EXTRACTION_IMAGE,
  //   image_content_text:
  //     'Example: Snap an account number displayed on a store’s counter to quickly send money.',
  //   details: [
  //     {
  //       sub: `Our AI technology instantly detects and extracts the account number and bank details.`,
  //     },
  //     {
  //       sub: `Simply confirm the details and follow the prompts to complete your transfer.`,
  //     },
  //   ],
  // },

  {
    title: 'Face Pay',
    icon: Extract_Indicator_Icon,
    description:
      'Send money swiftly to anyone with a Boldswitch account by snapping their face.',
    image: true,
    image_content: ACCOUNT_EXTRACTION_FACE_IMAGE,
    image_content_text:
      'Example: Snap a friend’s face to instantly transfer funds.',
    details: [
      {
        sub: `Take a photo (physical or online) of the recipient.`,
      },
      {
        sub: `Our AI matches their Boldswitch account securely.`,
      },
      {
        sub: `Send funds or tips without needing their personal details.`,
      },
    ],
  },

  {
    title: 'Data Sharing and Third-Party Services',
    icon: Lock_Indicator_Icon,
    link: true,
    description:
      'Snap & Pay uses secure AI technology to send funds or tips to Boldswitch users without exposing their personal details.',
  },
];
