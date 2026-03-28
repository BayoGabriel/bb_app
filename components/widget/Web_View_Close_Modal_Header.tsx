import { COLORS } from '@/constants/Colors';
import Ionicons from '@expo/vector-icons/Ionicons';
import BottomSheet from '@gorhom/bottom-sheet';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

interface ModalHeaderProps {
  modalRef: React.RefObject<BottomSheet>;
}

const WebViewCloseModalHeader: React.FC<ModalHeaderProps> = ({ modalRef }) => {
  return (
    <View style={styles.container}>
      <View />
      <Pressable onPress={() => modalRef.current?.close()}>
        <Ionicons
          name="close-sharp"
          size={35}
          style={styles.icon}
          color={COLORS.steelBlue}
        />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingVertical: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  icon: {
    marginRight: 10,
  },
});

export default WebViewCloseModalHeader;
