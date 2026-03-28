import React, { useContext } from 'react';

export const App_Screen_Context = React.createContext<any>(undefined);

export const app_screen_context_data = () => useContext(App_Screen_Context);

export const App_Operational_Screen_Context =
  React.createContext<any>(undefined);

export const app_operational_screen_context_data = () =>
  useContext(App_Operational_Screen_Context);

export const App_Screen_Extra_Context = React.createContext<any>(undefined);

export const app_screen_extra_context_data = () =>
  useContext(App_Screen_Extra_Context);

export const App_Screen_Pick_Up_Context = React.createContext<any>(undefined);

export const app_screen_pick_up_context_data = () =>
  useContext(App_Screen_Pick_Up_Context);
