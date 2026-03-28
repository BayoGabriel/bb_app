import { Info_Indicator } from '@/assets';
import NotificationAdvancedModal from '@/components/modals/Notification_Advanced_Modal';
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
function Authentication_Advanced_Modal_Error({
  errorModalRef,
  setErrorState,
  title,
  errorState,
  message,
  handlePress,
  buttonTitle,
  clearTitle,
}: transaction_error_modal_type) {
  return (
    <NotificationAdvancedModal
      ref={errorModalRef}
      title={title}
      onDismiss={() => {
        errorModalRef.current?.close();

        setErrorState({ ...errorState, error: false });

        handlePress && handlePress();
      }}
      buttonTitle={buttonTitle}
      clearTitle={clearTitle}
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

export default Authentication_Advanced_Modal_Error;
