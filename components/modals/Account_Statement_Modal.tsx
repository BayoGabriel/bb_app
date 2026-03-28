import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { account_statement_modal_type } from '@/types/components_types/modal_type';
import { Key, useEffect } from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import App_Text from '../ui/Text';
import Slide_From_Modal_Down_Modal from './Slide_From_Modal_Down_Modal';

const Account_Statement_Modal = ({
  modalArray,
  title,
  visible,
  setVisible,
  setContent,
  modalRef,
}: account_statement_modal_type) => {
  useEffect(() => {
    if (visible) {
      modalRef.current?.present();
    } else {
      modalRef.current?.close();
    }
  }, [visible]);

  return (
    <Slide_From_Modal_Down_Modal
      ref={modalRef}
      size={['45%']}
      indicator_slide="close"
      modalStyle={{
        alignSelf: 'center',
        width: '100%',
      }}
      onDismiss={() => setVisible(false)}
    >
      <View style={styles.container}>
        {/* <View style={styles.dividerLine} /> */}

        <App_Text title={title} style={styles.titleStyle} />

        <View style={styles.contentWrapper}>
          {modalArray.map(
            (
              item: { title: string | undefined },
              key: Key | null | undefined,
            ) => (
              <TouchableOpacity
                key={key}
                style={styles.content}
                onPress={() => {
                  setContent(item.title);
                  setVisible(false);
                  modalRef.current?.close();
                }}
              >
                <App_Text title={item.title} style={styles.contentTitle} />
              </TouchableOpacity>
            ),
          )}
        </View>
      </View>
    </Slide_From_Modal_Down_Modal>
  );
};

export default Account_Statement_Modal;

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 18,
    paddingVertical: 22,
    alignItems: 'center',
    gap: 30,
  },

  dividerLine: {
    width: 79,
    height: 3,
    backgroundColor: COLORS.lightBlack,
    borderRadius: 2,
  },

  titleStyle: {
    color: COLORS.steelBlue,
    fontSize: SIZES.medium,
    fontWeight: '600',
    textAlign: 'center',
  },

  contentWrapper: { width: '100%', gap: 10 },

  content: {
    borderTopWidth: 1,
    borderColor: COLORS.paleGray,
    width: '100%',
    paddingHorizontal: 4,
    paddingTop: 21,
    paddingBottom: 10,
  },

  contentTitle: {
    color: COLORS.midnightBlue,
    fontSize: SIZES.miniSmall,
    fontWeight: '500',
    textTransform: 'capitalize',
  },
});
