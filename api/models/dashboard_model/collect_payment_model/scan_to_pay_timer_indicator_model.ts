import { use_Scan_To_Pay_Context_Modal_Handler } from '@/contexts/dashboard_context/scan_to_pay_context';
import { use_Global_State_Modal_Handler } from '@/contexts/general_context/Use_State_Modal_Hook';
import { usePathname } from 'expo-router';
import { useEffect, useMemo } from 'react';
import { useTimer } from 'react-timer-hook';
import scan_to_pay_model from './scan_to_pay_model';
import { scan_to_pay_timer_cancel_model } from './scan_to_pay_timer_cancel_model';

export const scan_to_pay_timer_indicator_model = () => {
  const pathname = usePathname();

  const { payment_indicator } = use_Global_State_Modal_Handler();

  const { time_management, check_for_expired } =
    use_Scan_To_Pay_Context_Modal_Handler();

  const { refetch, set_pause_time, pause_time } = scan_to_pay_model();

  const { handle_cancel_payment } = scan_to_pay_timer_cancel_model();

  const { seconds, minutes, isRunning, restart, pause, start, resume } =
    useTimer({
      expiryTimestamp: time_management,
      autoStart: true,
      onExpire: () => {
        if (check_for_expired) return;

        handle_cancel_payment();
      },
    });

  const handle_restart = (timer: any) => {
    restart(timer, true);
  };

  useEffect(() => {
    if (seconds > 0 && seconds % 3 === 0) {
      console.log(`${seconds} seconds elapsed (interval hit)`);
      if (payment_indicator) return;

      refetch();
    }
  }, [seconds]);

  console.log(pause_time, 'pause_time___pause_time');

  useEffect(() => {
    if (
      pause_time &&
      pathname === '/dashboard/payment_collection/Scan_And_Pay'
    ) {
      start();

      set_pause_time();
    }
  }, [pause_time, pathname]);

  return useMemo(
    () => ({
      handle_restart,
      seconds,
      minutes,
      isRunning,
      time_management,
      pause,
      restart,
      start,
      payment_indicator,
      resume,
      pause_time,
    }),
    [
      seconds,
      minutes,
      isRunning,
      time_management,
      payment_indicator,
      pause_time,
    ],
  );
};
