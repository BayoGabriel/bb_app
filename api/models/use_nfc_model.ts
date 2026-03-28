import { useCallback, useEffect, useMemo, useState } from 'react';
import NfcManager, { NfcTech } from 'react-native-nfc-manager';

export const use_nfc_model = () => {
  const [isSupported, setIsSupported] = useState<boolean>(false);
  const [isEnabled, setIsEnabled] = useState<boolean>(false);
  const [lastTag, setLastTag] = useState<any>(null);
  const [reading, setReading] = useState<boolean>(false);

  // ✅ Start NFC safely (once)
  useEffect(() => {
    const initNfc = async () => {
      const supported = await NfcManager.isSupported();
      setIsSupported(supported);

      if (supported) {
        await NfcManager.start();
        const enabled = await NfcManager.isEnabled();
        setIsEnabled(enabled);
      }
    };

    initNfc();

    return () => {
      NfcManager.cancelTechnologyRequest().catch(() => {});
    };
  }, []);

  // ✅ Read NFC tag (called from UI event)
  const readTag = useCallback(async () => {
    if (!isSupported || !isEnabled) {
      throw new Error('NFC not available on this device');
    }

    try {
      setReading(true);

      await NfcManager.requestTechnology(NfcTech.Ndef);
      const tag = await NfcManager.getTag();

      setLastTag(tag);
      return tag;
    } finally {
      setReading(false);
      NfcManager.cancelTechnologyRequest().catch(() => {});
    }
  }, [isSupported, isEnabled]);

  //   return {
  // isSupported,
  // isEnabled,
  // reading,
  // lastTag,
  // readTag,
  //   };

  return useMemo(
    () => ({
      isSupported,
      isEnabled,
      reading,
      lastTag,
      readTag,
    }),
    [isSupported, isEnabled, reading, lastTag],
  );
};
