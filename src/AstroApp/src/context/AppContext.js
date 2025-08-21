import { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [selectedSign, setSelectedSign] = useState('aries');

  return (
    <AppContext.Provider value={{ selectedSign, setSelectedSign }}>
      {children}
    </AppContext.Provider>
  );
};
