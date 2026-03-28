import { modal_auth_wrapper_props } from '@/types/components_types/layout_types';
import { Fragment } from 'react';
import Authentication_Advanced_Modal_Error from '../extentions/modal_extensions/Authentication_Advanced_Modal_Error';
import Loader_Components from '../modals/Loader_Component';

const AuthLoaderAdvancedErrorWrapper: React.FC<modal_auth_wrapper_props> = ({
  children,
  loaderRef,
  errorModalRef,
  status,
  setStatus,
  loaderText = 'Validating OTP...',
  handlePress,
  buttonTitle,
  clearTitle,
}) => {
  return (
    <Fragment>
      {children}

      <Loader_Components ref={loaderRef} text={loaderText} />

      <Fragment>
        <Authentication_Advanced_Modal_Error
          errorModalRef={errorModalRef}
          setErrorState={setStatus}
          title={status?.title || 'Error Processing Request...'}
          errorState={status}
          handlePress={handlePress}
          buttonTitle={buttonTitle}
          clearTitle={clearTitle}
        />
      </Fragment>
    </Fragment>
  );
};

export default AuthLoaderAdvancedErrorWrapper;
