import {
  Email_Support_Icon,
  Facebook_Icon,
  Instagram_Icon,
  Live_Chat_Icon,
  Phone_Support_Icon,
  Support_Portal,
  X_Icon,
} from '@/assets';

const Notifications = {
  messageData: [
    {
      title: 'Transaction History',
      subTitle: 'Track your account activity effortlessly.',
      date: '4:34 PM',
      route: '/dashboard/messages/Transaction_Notification',
    },
    {
      title: 'Announcements',
      subTitle: 'Stay informed with important updates',
      date: '12/3/2023',
      route: '/dashboard/messages/Announcements',
    },
    {
      title: 'Support Center',
      subTitle: 'Questions or need help?',
      date: '12/3/2023',
      route: '/dashboard/messages/Support_Center',
    },
  ],
  annoucementData: [
    {
      title: 'Exclusive Airtime deals, Hurry Now!',
      subTitle:
        'Buy Airtime for all Networks with Boldswitch and enjoy up to 2% cashback instantly.',
      date: 'Feb 18, 4:34 PM',
    },
    {
      title: 'Exclusive Airtime deals, Hurry Now!',
      subTitle:
        'Buy Airtime for all Networks with Boldswitch and enjoy up to 2% cashback instantly.',
      date: 'Feb 18, 4:34 PM',
    },
    {
      title: 'Exclusive Airtime deals, Hurry Now!',
      subTitle:
        'Buy Airtime for all Networks with Boldswitch and enjoy up to 2% cashback instantly.',
      date: 'Feb 18, 4:34 PM',
    },
  ],
  supportData: [
    {
      badgeTitle: 'Avg. Response Time: 1 Min',
      icon: <Live_Chat_Icon />,
      title: 'Live Chat',
      subTitle: 'Initiate a conversation with us',
    },
    {
      badgeTitle: 'Avg. Response Time: 5 Min',
      icon: <Email_Support_Icon />,
      title: 'Email',
      subTitle: 'support@boldswitch.ng',
      link: 'mailto:support@boldswitch.ng',
    },
    {
      badgeTitle: 'Avg. Response Time: 1 Min',
      icon: <Phone_Support_Icon />,
      title: 'Phone Number',
      subTitle: '09123096819',
      link: 'tel:09123096819',
    },
    {
      icon: <Support_Portal />,
      title: 'Boldswitch App learn portal',
      subTitle: 'Read articles & FAQs on how to use Boldswitch App',
      link: 'https://help.boldswitch.ng',
    },
  ],
  socialMediaData: {
    title: 'Contact our support through any of our social media pages.',
    data: [
      {
        icon: <Facebook_Icon />,
        link: 'https://www.facebook.com/boldswitch_pay',
      },
      {
        icon: <Instagram_Icon />,
        link: 'https://www.instagram.com/boldswitch_pay',
      },
      {
        icon: <X_Icon />,
        link: 'https://x.com/boldswitch_pay?s=21',
      },
    ],
  },
};

export default Notifications;
