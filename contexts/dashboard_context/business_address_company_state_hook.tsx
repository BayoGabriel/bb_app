import React, { createContext, ReactNode, useContext, useState } from 'react';

// Create Context
const Profile_Business_Address_Company_State_Hook_Context =
  createContext<any>(null);

export const Profile_Business_Company_Address_State_Provider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [openDetails, setOpenDetails] = useState(false);

  return (
    <Profile_Business_Address_Company_State_Hook_Context.Provider
      value={{
        openDetails,
        setOpenDetails,
      }}
    >
      {children}
    </Profile_Business_Address_Company_State_Hook_Context.Provider>
  );
};

// Hook to access modal context
export const use_Profile_Business_Company_Address_State_Handler = () => {
  const context = useContext(
    Profile_Business_Address_Company_State_Hook_Context
  );
  if (!context) {
    throw new Error(
      'useModalHandler must be used within a Profile_Business_Company_Address_State_Provider'
    );
  }
  return context;
};
