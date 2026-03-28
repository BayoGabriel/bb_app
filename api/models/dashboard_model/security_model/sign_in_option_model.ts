import CONSTANT from '@/constants/contants';
import { app_screen_extra_context_data } from '@/contexts/context';
import { use_Success_Context_Handler } from '@/contexts/dashboard_context/use_sucess_context';
import { use_biometric_auth } from '@/helper_functions/general_helper_function/use_biometric_auth';
import { Use_Local_Storage } from '@/hooks/Use_Local_Storage';
import { useEffect, useMemo } from 'react';

const sign_in_option_model = () => {
  const { authenticate } = use_biometric_auth();

  const { getItem, setItem } = Use_Local_Storage(
    CONSTANT.BOLD_APP_LOCAL_STORAGE
  );

  const { biometric } = app_screen_extra_context_data();

  const { biometric: biometric_title, set_biometric } =
    use_Success_Context_Handler();

  useEffect(() => {
    set_biometric(biometric);
  }, []);

  const handle_biometric = async () => {
    const details = await getItem();

    authenticate(() => {
      if (biometric) {
        set_biometric(false);

        setItem({ ...details, biometric: false });
      } else {
        set_biometric(true);

        setItem({ ...details, biometric: true });
      }
    });
  };

  return useMemo(
    () => ({ biometric_title, set_biometric, authenticate: handle_biometric }),
    [biometric_title, biometric]
  );
};

export default sign_in_option_model;

//  const handle_biometric = () => {
//     authenticate(
//       () => {
//         handleFormSubmit();
//       },
//       {
//         promptMessage: 'Confirm your identity',
//         fallbackLabel: 'Use PIN',
//         cancelLabel: 'Cancel',
//         disableDeviceFallback: false,
//       }
//     );
//   };
