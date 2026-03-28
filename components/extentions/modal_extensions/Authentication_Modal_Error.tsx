import { Info_Indicator } from '@/assets';
import NotificationBottomModal from '@/components/modals/Notification_Bottom_Modal';
import { transaction_error_modal_type } from '@/types/components_types/extention_types';

/**
 * Reusable function to handle the loader modal dismiss logic.
 *
 * @param {function} setErrorState - To set Amount.
 * @param {any} title - Error title.
 * @param {any} errorState - Error state.
 * @param {React.RefObject<any>} errorModalRef - The reference to the Error modal.
 *  * @param {function} handlePress - and extra function to manipulate content.
 */
function Authentication_Modal_Error({
  errorModalRef,
  setErrorState,
  title,
  errorState,
  message,
  handlePress,
}: transaction_error_modal_type) {
  return (
    <NotificationBottomModal
      ref={errorModalRef}
      title={title}
      onDismiss={() => {
        errorModalRef.current?.close();

        setErrorState({ ...errorState, error: false });

        handlePress && handlePress();
      }}
      message={errorState.description || message}
      Image={Info_Indicator}
      clearCode={false}
      onPress={() => {
        errorModalRef.current?.close();

        setErrorState({ ...errorState, error: false });

        handlePress && handlePress();
      }}
    />
  );
}

export default Authentication_Modal_Error;
