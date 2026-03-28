import {
  Airtime_Top_Up,
  Data_Top_Up,
  Electricity_Top_Up,
  Tv_Top_Up,
} from '@/assets';
import { COLORS } from '@/constants/Colors';
import { tab_item } from '@/types/components_types/widget_type';
import { router } from 'expo-router';

export const bill_screen_data = [
  {
    icon: Airtime_Top_Up,
    name: 'Mobile Airtime Topup',
    route: () => router.push('/dashboard/bills/Bill_Airtime'),
  },
  {
    icon: Data_Top_Up,
    name: 'Buy Internet Data',
    route: () => router.push('/dashboard/bills/Bill_Data'),
  },
  {
    icon: Tv_Top_Up,
    name: 'Cable Tv Subscription',
    route: () => router.push('/dashboard/bills/tv_bills/Tv_First_Screen'),
  },
  {
    icon: Electricity_Top_Up,
    name: 'Buy Power',
    route: () => router.push('/dashboard/bills/Power'),
  },
];

export const TYPE_OF_POWER = [
  {
    id: '1', // acts as primary key, should be unique and non-empty string
    label: 'Prepaid',
    value: 'Prepaid',
    color: COLORS.Primary,
  },
  {
    id: '2',
    label: 'Postpaid',
    value: 'Postpaid',
    color: COLORS.Primary,
  },
];

export const beneficiary_tabs: tab_item[] = [
  { label: 'Transfer', value: 'transfer' },
  { label: 'Boldswitch', value: 'bold' },
  { label: 'Bill', value: 'bill' },
];
