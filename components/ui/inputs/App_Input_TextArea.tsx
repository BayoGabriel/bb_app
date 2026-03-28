import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  NativeSyntheticEvent,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TextInputContentSizeChangeEventData,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  minHeight?: number;
  maxHeight?: number;
  maxLength?: number;
  autoGrow?: boolean;
  showCounter?: boolean;
  style?: ViewStyle;
  inputStyle?: TextStyle;
  clearable?: boolean;
  accessibleLabel?: string;
  testID?: string;
};

/**
 * BigTextArea
 *
 * - autoGrow: whether to resize height automatically as user types
 * - minHeight / maxHeight: control the grow limits (in px)
 * - maxLength: character limit
 * - showCounter: show remaining/used characters
 * - clearable: show an "X" button to clear content
 */
export const BigTextArea: React.FC<Props> = ({
  value,
  onChangeText,
  placeholder = 'Write something...',
  minHeight = 120,
  maxHeight = 400,
  maxLength,
  autoGrow = true,
  showCounter = true,
  style,
  inputStyle,
  clearable = true,
  accessibleLabel = 'Text area',
  testID,
}) => {
  const [height, setHeight] = useState<number>(minHeight);
  const inputRef = useRef<TextInput | null>(null);

  useEffect(() => {
    // when value externally changes (e.g. programmatically), we may want to adjust height.
    if (!autoGrow) return;
    // small timeout to let layout settle
    const t = setTimeout(() => {
      // measure by setting minHeight (no-op) — contentSize will update on next layout
      setHeight((h) => Math.max(h, minHeight));
    }, 50);
    return () => clearTimeout(t);
  }, [value, autoGrow, minHeight]);

  const onContentSizeChange = useCallback(
    (e: NativeSyntheticEvent<TextInputContentSizeChangeEventData>) => {
      if (!autoGrow) return;
      const contentHeight = Math.round(e.nativeEvent.contentSize.height);
      // clamp between min and max
      const newHeight = Math.min(Math.max(contentHeight, minHeight), maxHeight);
      setHeight(newHeight);
    },
    [autoGrow, minHeight, maxHeight]
  );

  const onClear = useCallback(() => {
    onChangeText('');
    // focus back to input after clearing
    inputRef.current?.focus();
  }, [onChangeText]);

  const remaining = maxLength ? maxLength - value.length : undefined;

  return (
    <View style={[styles.container, style]}>
      <TextInput
        ref={inputRef}
        testID={testID}
        value={value}
        onChangeText={(t) => {
          if (maxLength && t.length > maxLength) {
            onChangeText(t.slice(0, maxLength));
          } else {
            onChangeText(t);
          }
        }}
        placeholder={placeholder}
        multiline
        onContentSizeChange={onContentSizeChange}
        style={[
          styles.input,
          inputStyle,
          { height: autoGrow ? Math.max(height, minHeight) : minHeight },
        ]}
        textAlignVertical="top"
        underlineColorAndroid="transparent"
        accessibilityLabel={accessibleLabel}
        accessibilityHint="Multi-line text input"
        maxLength={maxLength}
        // make Enter/Return present new line in multi-line
        blurOnSubmit={false}
      />

      <View style={styles.footer}>
        {clearable && value.length > 0 ? (
          <TouchableOpacity
            onPress={onClear}
            style={styles.clearButton}
            accessibilityLabel="Clear text"
            accessibilityHint="Clears the text area"
          >
            <Text style={styles.clearText}>Clear</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.clearPlaceholder} />
        )}

        {showCounter && typeof remaining === 'number' ? (
          <Text
            style={[
              styles.counter,
              remaining <= Math.round((maxLength ?? 0) * 0.1) &&
                styles.counterWarning,
            ]}
            accessibilityLabel="Character remaining"
          >
            {remaining}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#D0D5DD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    // iOS shadow subtle
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.02,
        shadowRadius: 1,
        shadowOffset: { width: 0, height: 1 },
      },
    }),
  },
  footer: {
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  clearButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  clearText: {
    color: '#ff3b30',
    fontSize: 13,
  },
  clearPlaceholder: {
    width: 48, // keep layout stable when clear button hidden
  },
  counter: {
    fontSize: 12,
    color: '#6b7280',
  },
  counterWarning: {
    color: '#b91c1c',
  },
});
