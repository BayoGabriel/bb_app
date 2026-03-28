import { use_keypad_options } from "@/types/components_types/ui_types";

export const handle_currency_keypad = ({
  key,
  maxDecimals = 2,
  value,
  setValue,
  onChange,
  setLoader,
}: use_keypad_options) => {
  setLoader(true);
  const sameValue = value;

  // Prevent multiple dots
  if (value.includes(".") && key === ".") {
    setLoader(false);
    return;
  }

  // Handle Delete
  if (key === "Delete") {
    if (value.length > 1) {
      const newVal = value.slice(0, -1);

      setValue(newVal);
      onChange(newVal);
    } else {
      setValue("0");
      onChange("0");
    }
    return;
  }

  // Enforce decimal precision
  if (sameValue.split(".")[1]?.length === maxDecimals) {
    return;
  }

  // Replace leading zero
  if (value === "0") {
    if (key === ".") {
      setValue("0.");

      onChange("0.");

      return;
    }

    setValue(key);

    onChange(key);
  } else {
    const newVal = value + key;
    console.log(newVal);

    setValue(newVal);

    onChange(newVal);
  }
};

// import { useCallback } from 'react';

// type UseKeypadOptions = {
//   key: any;
//   maxDecimals?: number;
//   value: string;
//   setValue: (val: string) => void;
//   onChange?: (val: string | number) => void;
//   setLoader: (x: string) => void;
// };

// export const handle_currency_keypad = ({
//   key,
//   maxDecimals = 2,
//   value,
//   setValue,
//   onChange,
//   setLoader,
// }: UseKeypadOptions) => {
//   const handleKeyPress = useCallback(
//     (key: string) => {
//       setLoader('loader');
//       const sameValue = value;

//       // Prevent multiple dots
//       if (value.includes('.') && key === '.') {
//         setLoader('');
//         return;
//       }

//       // Handle Delete
//       if (key === 'Delete') {
//         if (value.length > 1) {
//           const newVal = value.slice(0, -1);

//           setValue(newVal);
//           onChange?.(newVal);
//         } else {
//           setValue('0');
//           onChange?.('0');
//         }
//         return;
//       }

//       // Enforce decimal precision
//       if (sameValue.split('.')[1]?.length === maxDecimals) {
//         return;
//       }

//       // Replace leading zero
//       if (value === '0') {
//         if (key === '.') {
//           setValue('0.');

//           onChange?.('0.');

//           return;
//         }

//         setValue(key);

//         onChange?.(key);
//       } else {
//         const newVal = value + key;

//         setValue(newVal);

//         onChange?.(newVal);
//       }
//     },
//     [value, maxDecimals, onChange]
//   );

//   return { value, setValue, setLoader, handleKeyPress };
// };
