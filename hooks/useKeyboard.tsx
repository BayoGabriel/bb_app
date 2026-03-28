import { useMemo, useState } from 'react';
import { Keyboard } from 'react-native';

/**
 * Custom hook to detect the visibility of the keyboard.
 *
 * @returns {boolean} - Returns true if the keyboard is open, otherwise false.
 */
const useKeyboard = () => {
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  useMemo(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => setKeyboardOpen(true)
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => setKeyboardOpen(false)
    );

    return () => {
      keyboardDidShowListener.remove();
      keyboardDidHideListener.remove();
    };
  }, []);

  return keyboardOpen;
};

export default useKeyboard;
