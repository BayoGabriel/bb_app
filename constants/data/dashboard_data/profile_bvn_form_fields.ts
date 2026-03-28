import { KeyboardTypeOptions } from 'react-native';

export const profile_bvn_form_fields = [
  {
    name: 'bvn',
    title: 'Bank Verification Number',
    placeholder: 'Bank Verification Number',
    maxLength: 11,
  },
  { name: 'firstName', title: 'First Name', placeholder: 'First Name' },
  { name: 'lastName', title: 'Last Name', placeholder: 'Last Name' },
];

export const profile_address_form_fields: {
  name: string;
  title: string;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  canEdit?: boolean;
}[] = [
  {
    name: 'street',
    title: 'Street Name',
    placeholder: 'Street Name e.g 123 Kent street',
  },
  {
    name: 'postalCode',
    title: 'Postal code',
    placeholder: 'Postal code',
    keyboardType: 'numeric',
  },
  { name: 'city', title: 'City', placeholder: 'City' },
  { name: 'state', title: 'State', placeholder: 'State' },
  {
    name: 'country',
    title: 'Country/Region',
    placeholder: 'Country/Region',
  },
];

export const profile_selfie_instructions_details = [
  { text: 'Take a selfie of yourself with a neutral expression.' },
  {
    text: 'Make sure your whole face is visible, centered, and your eyes open.',
  },
];

export const profile_business_address_form_fields: {
  name: string;
  title: string;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  canEdit?: boolean;
}[] = [
  {
    name: 'street',
    title: 'Street Name',
    placeholder: 'Street Name e.g 123 Kent street',
  },
  { name: 'city', title: 'City', placeholder: 'City' },
  { name: 'state', title: 'State', placeholder: 'State' },
  {
    name: 'postalCode',
    title: 'Postal code',
    placeholder: 'Postal code',
    keyboardType: 'numeric',
  },
];
