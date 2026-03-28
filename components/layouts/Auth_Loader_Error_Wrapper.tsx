import { modal_auth_wrapper_props } from "@/types/components_types/layout_types";
import { Fragment, memo } from "react";
import Authentication_Modal_Error from "../extentions/modal_extensions/Authentication_Modal_Error";
import Loader_Components from "../modals/Loader_Component";

const Auth_Loader_Error_Wrapper: React.FC<modal_auth_wrapper_props> = ({
  children,
  loaderRef,
  errorModalRef,
  status,
  setStatus,
  loaderText = "Validating OTP...",
  handlePress,
  handleLoaderChange,
}) => {
  return (
    <Fragment>
      {children}

      <Loader_Components
        ref={loaderRef}
        text={loaderText}
        handleLoaderChange={handleLoaderChange}
      />

      <Fragment>
        <Authentication_Modal_Error
          errorModalRef={errorModalRef}
          setErrorState={setStatus}
          title={status?.title || "Error Processing Request..."}
          errorState={status}
          handlePress={handlePress}
        />
      </Fragment>
    </Fragment>
  );
};

export default memo(Auth_Loader_Error_Wrapper);
