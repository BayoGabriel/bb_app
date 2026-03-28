import { TYPE_OF_POWER } from '@/constants/data/dashboard_data/bills_first_page_data';
import BottomSheet from '@gorhom/bottom-sheet';
import React, {
  createContext,
  ReactNode,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';
import { RadioButtonProps } from 'react-native-radio-buttons-group';

// Create Context
const Dashboard_Bills_State_Context = createContext<any>(null);

export const Dashboard_Bills_State_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const networkRef = useRef<BottomSheet>(null);

  const tvDataRef = useRef<BottomSheet>(null);

  const networkDataRef = useRef<BottomSheet>(null);

  const contactModalRef = useRef<BottomSheet>(null);

  const benficiaryRef = useRef<BottomSheet>(null);

  const benficiaryRemoveRef = useRef<BottomSheet>(null);

  const powerModalRef = useRef<BottomSheet>(null);

  const [selected_network, set_selected_network] = useState<any>({});

  const [selected_network_data, set_selected_network_data] = useState<any>({});

  const [selected_tv, set_selected_tv] = useState<any>({});

  const [bills_beneficiary, set_bills_beneficiary] = useState<any>({});

  const [selected_power, set_selected_power] = useState<any>({});

  const [phone_number, set_phone_number] = useState('');

  const [card_number, set_card_number] = useState('');

  const [power_number, set_power_number] = useState('');

  const [show_label, set_show_label] = useState(false);

  const [beneficiary_checker, set_beneficiary_checker] = useState(false);

  const [beneficiary_adding, set_beneficiary_adding] = useState(false);

  const radioButtons: RadioButtonProps[] = useMemo(() => TYPE_OF_POWER, []);

  const [remove_beneficiary, set_remove_beneficiary] = useState<any>({});

  const [selected_power_type_id, set_selected_power_type_id] = useState<
    string | undefined
  >('1');

  return (
    <Dashboard_Bills_State_Context.Provider
      value={{
        powerModalRef,
        tvDataRef,
        networkRef,
        networkDataRef,
        contactModalRef,
        benficiaryRef,
        benficiaryRemoveRef,
        selected_network,
        set_selected_network,
        phone_number,
        set_phone_number,
        show_label,
        set_show_label,
        selected_network_data,
        set_selected_network_data,
        card_number,
        set_card_number,
        selected_tv,
        set_selected_tv,
        bills_beneficiary,
        set_bills_beneficiary,
        beneficiary_checker,
        set_beneficiary_checker,
        beneficiary_adding,
        set_beneficiary_adding,
        power_number,
        set_power_number,
        selected_power,
        set_selected_power,
        radioButtons,
        selected_power_type_id,
        set_selected_power_type_id,
        remove_beneficiary,
        set_remove_beneficiary,
      }}
    >
      {children}
    </Dashboard_Bills_State_Context.Provider>
  );
};

// Hook to access modal context
export const use_Dashboard_Bills_State_Handler = () => {
  const context = useContext(Dashboard_Bills_State_Context);
  if (!context) {
    throw new Error(
      'use_Dashboard_Bills_State_Handler must be used within a Dashboard_Bills_State_Provider'
    );
  }
  return context;
};
