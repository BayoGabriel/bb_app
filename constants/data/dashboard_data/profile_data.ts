import {
  Account_Limit,
  Address_Verification_Icon,
  Business_Basic_Verification_Icon,
  Bvn_Verification_Icon,
  Cash_Bonus_Icon,
  Email_Verification_Icon,
  Id_Document_Upload,
  Manage_Business,
  Owner_Profile,
  Security_Icon,
  Select_Pic,
  Statement_Report_Icon,
  Support_Icon,
  Take_Pic,
} from '@/assets';
import { Business_Id_Verification_Icon } from '@/assets/svgs/Business_ID_Verification_Icon';
import { Face_Verification_Icon } from '@/assets/svgs/Face_Verification_Icon';
import { tier_increamental_level_styles } from '@/styles/components_styles/widget_styles/tier_increamental_level_styles';

export const PROFILE_UNVERIFIED_SCREEN_DATA = [
  {
    text: 'SETTINGS',
    list: [
      {
        icon: Owner_Profile,
        name: 'Personal Verification',
        route: '/dashboard/profile/profile_verification',
      },
      {
        icon: Owner_Profile,
        name: 'Business Verification',
        route: '/dashboard/profile/profile_business_verification',
      },
      {
        icon: Owner_Profile,
        name: 'Owner Profile',
        route: 'dashboard/profile/owner_profile',
      },
      {
        icon: Security_Icon,
        name: 'Security',
        route: 'dashboard/profile/security',
      },
    ],
  },

  {
    text: 'MORE',
    list: [
      {
        icon: Support_Icon,
        name: 'Support',
        route: 'dashboard/messages/Support_Center',
      },
    ],
  },
];

export const PROFILE_SCREEN_DATA = [
  {
    text: 'SETTINGS',
    list: [
      {
        icon: Owner_Profile,
        name: 'Personal Verification',
        route: '/dashboard/profile/profile_verification',
      },
      {
        icon: Owner_Profile,
        name: 'Business Verification',
        route: '/dashboard/profile/profile_business_verification',
      },
      {
        icon: Owner_Profile,
        name: 'Owner Profile',
        route: 'dashboard/profile/owner_profile',
      },
      {
        icon: Manage_Business,
        name: 'Manage Business',
        route: 'dashboard/profile/business_management',
      },

      {
        icon: Account_Limit,
        name: 'Account Limits',
        route: 'dashboard/profile/account_limit',
      },
      {
        icon: Security_Icon,
        name: 'Security',
        route: 'dashboard/profile/security',
      },
    ],
  },

  {
    text: 'MORE',
    list: [
      {
        icon: Cash_Bonus_Icon,
        name: 'Cashback Bonus',
        route: 'dashboard/profile/cashback',
      },
      {
        icon: Statement_Report_Icon,
        name: 'Account Statement & Reports',
        route: 'dashboard/profile/account_statement_and_reports',
      },
      {
        icon: Support_Icon,
        name: 'Support',
        route: 'dashboard/messages/Support_Center',
      },
    ],
  },
];

export const PROFILE_SCREEN_DATA_EMPLOYEE = [
  {
    text: 'SETTINGS',
    list: [
      {
        icon: Owner_Profile,
        name: 'Personal Verification',
        route: '/dashboard/profile/profile_verification',
      },
      {
        icon: Owner_Profile,
        name: 'Business Verification',
        route: '/dashboard/profile/profile_business_verification',
      },
      {
        icon: Owner_Profile,
        name: 'Owner Profile',
        route: 'dashboard/profile/owner_profile',
      },
      {
        icon: Account_Limit,
        name: 'Account Limits',
        route: 'dashboard/profile/account_limit',
      },
      {
        icon: Security_Icon,
        name: 'Security',
        route: 'dashboard/profile/security',
      },
    ],
  },

  {
    text: 'MORE',
    list: [
      {
        icon: Cash_Bonus_Icon,
        name: 'Cashback Bonus',
        route: 'dashboard/profile/cashback',
      },
      {
        icon: Statement_Report_Icon,
        name: 'Account Statement & Reports',
        route: 'dashboard/profile/account_statement_and_reports',
      },
      {
        icon: Support_Icon,
        name: 'Support',
        route: 'dashboard/messages/Support_Center',
      },
    ],
  },
];

export const person_verification_map: Record<
  string,
  { title: string; image: any }
> = {
  email: { title: 'Email Address', image: Email_Verification_Icon },
  bvn: {
    title: 'Bank Verification Number (BVN)',
    image: Bvn_Verification_Icon,
  },
  address: { title: 'Residential Address', image: Address_Verification_Icon },
  IDNumber: { title: 'ID Number', image: Id_Document_Upload },
  IDImageExt: { title: 'ID Image', image: Id_Document_Upload },
  NIN: {
    title: 'National Identification Number (NIN)',
    image: Id_Document_Upload,
  },
  selfie: { title: 'Facial Verification', image: Face_Verification_Icon },
  faceVerifyselfieBlob: {
    title: 'Face Verify Selfie',
    image: Face_Verification_Icon,
  },
};

export const business_verification_map: Record<
  string,
  { title: string; image: any }
> = {
  companyRegNo: {
    title: 'Company verification',
    image: Business_Basic_Verification_Icon,
  },
  companyAddress: {
    title: 'Address verification',
    image: Business_Basic_Verification_Icon,
  },
  addressVerificationUrl: {
    title: 'Address Upload',
    image: Business_Id_Verification_Icon,
  },
  incorporationCertificateUrl: {
    title: 'Incorporation Certificate Upload',
    image: Business_Id_Verification_Icon,
  },
  mermatDocUrl: {
    title: 'Memorandum Certificate Upload',
    image: Business_Id_Verification_Icon,
  },
};

export const profile_steps = [
  {
    title: 'Basic',
    levelStyles: {
      indicator: tier_increamental_level_styles.LevelIndicatorBeginning,
      textDecorator: tier_increamental_level_styles.levelTextDecorator,
      caretStyle: tier_increamental_level_styles.levelTextDecoratorIcon,
    },
  },
  {
    title: 'Tier 1',
    levelStyles: {
      indicator: tier_increamental_level_styles.LevelIndicator,
      textDecorator: tier_increamental_level_styles.levelTextDecoratorCenter,
      caretStyle: tier_increamental_level_styles.levelTextDecoratorIcoCenter,
    },
  },
  {
    title: 'Tier 2',
    levelStyles: {
      indicator: tier_increamental_level_styles.LevelIndicatorEnding,
      textDecorator: tier_increamental_level_styles.levelTextDecoratorRight,
      caretStyle: tier_increamental_level_styles.levelTextDecoratorIconRight,
    },
  },
];

export const profile_personal_steps = [
  {
    title: 'Basic',
    levelStyles: {
      indicator: tier_increamental_level_styles.LevelIndicatorBeginning,
      textDecorator: tier_increamental_level_styles.levelTextDecorator,
      caretStyle: tier_increamental_level_styles.levelTextDecoratorIcon,
    },
  },
  {
    title: 'Tier 1',
    levelStyles: {
      indicator: tier_increamental_level_styles.LevelIndicatorEnding,
      textDecorator: tier_increamental_level_styles.levelTextDecoratorRight,
      caretStyle: tier_increamental_level_styles.levelTextDecoratorIconRight,
    },
  },
];

export const photo_array = [
  { title: 'Take Photo', image: Take_Pic },
  { title: 'Select Photo', image: Select_Pic },
];
