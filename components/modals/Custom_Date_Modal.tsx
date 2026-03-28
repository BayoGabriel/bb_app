import { COLORS } from '@/constants/Colors';
import Confirm_IOS_Date from '@/helper_functions/general_helper_function/Confirm_IOS_Date';
import handle_date_change from '@/helper_functions/general_helper_function/handle_date_change';
import { custom_date_model_style } from '@/styles/components_styles/modal_styles/custom_date_model_style';
import { custom_date_rage_modal_type } from '@/types/general_types/general_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import DateTimePicker from '@react-native-community/datetimepicker';
import React, { forwardRef, useCallback, useRef, useState } from 'react';
import { Platform } from 'react-native';
import Date_Modal_Header from '../widget/Date_Modal_Header';
import Date_Picker_Actions from '../widget/Date_Picker_Actions';
import Date_Picker_Card from '../widget/Date_Picker_Card_Phone';
import Date_Picker_IOS_Modal from '../widget/Date_Picker_IOS_Modal';

const Custom_Date_Modal = forwardRef<BottomSheet, custom_date_rage_modal_type>(
  ({ onDismiss, title, OnPress, ClearTimer, businessRegDateModalRef }, ref) => {
    // 👇 gesture ref for the picker
    const pickerGestureRef = useRef(null);

    const [date, setDate] = useState(new Date());

    const [getDateOne, setGetDateOne] = useState('');

    const [sendDateOne, setSendDateOne] = useState('');

    const [showDateIndicator, setShowDateIndicator] = useState('');

    const [open, setOpen] = useState(false);

    return (
      <>
        <BottomSheet
          ref={ref}
          index={-1}
          snapPoints={['40%']}
          keyboardBlurBehavior={'restore'}
          backgroundStyle={{
            backgroundColor: COLORS.white,
            borderRadius: 30,
          }}
          enablePanDownToClose={open}
          enableHandlePanningGesture={open}
          enableContentPanningGesture={false}
          enableOverDrag={false}
          enableDynamicSizing={false}
          onClose={onDismiss}
          android_keyboardInputMode={'adjustPan'}
          containerStyle={{
            margin: 10,
            borderRadius: 30,
          }}
          backdropComponent={useCallback(
            (props: any) => (
              <BottomSheetBackdrop
                appearsOnIndex={0}
                disappearsOnIndex={-1}
                {...props}
                pressBehavior={'close'}
              />
            ),
            [],
          )}
          // style={{ backgroundColor: 'transparent' }}
        >
          <>
            <BottomSheetView style={custom_date_model_style.firstRow}>
              <Date_Modal_Header
                title={title || 'Business Registration'}
                onClose={() => businessRegDateModalRef.current?.close()}
              />

              {Platform.OS === 'ios' ? (
                !open && (
                  <Date_Picker_IOS_Modal
                    getDateOne={getDateOne}
                    setShowDateIndicator={setShowDateIndicator}
                    setOpen={setOpen}
                    onClear={ClearTimer}
                    onConfirm={OnPress}
                    sendDateOne={sendDateOne} // Example formatted date
                  />
                )
              ) : (
                <Date_Picker_Card
                  getDateOne={getDateOne}
                  setShowDateIndicator={setShowDateIndicator}
                  setOpen={setOpen}
                  onConfirm={OnPress}
                  sendDateOne={sendDateOne} // Example formatted date
                />
              )}

              {open && (
                <DateTimePicker
                  mode="date"
                  display="spinner"
                  value={date}
                  accessibilityViewIsModal={false}
                  aria-checked={false}
                  aria-hidden={false}
                  aria-modal={false}
                  collapsable={false}
                  onTouchCancel={() => setOpen(false)}
                  onChange={({ type }: any, selectedDate: any) => {
                    handle_date_change({
                      type: type,
                      selectedDate: selectedDate || new Date(),
                      setDate,
                      setGetDateOne,
                      setSendDateOne,
                      setOpen,
                      setShowDateIndicator,
                    });
                  }}
                  accentColor={COLORS.midnightBlue}
                  textColor={COLORS.midnightBlue}
                  style={custom_date_model_style.datePicker}
                />
              )}

              {open && Platform.OS === 'ios' && (
                <Date_Picker_Actions
                  onCancel={() => setOpen(false)}
                  onConfirm={() =>
                    Confirm_IOS_Date({
                      date,
                      showDateIndicator,
                      setGetDateOne,
                      setSendDateOne,
                      setOpen,
                      setShowDateIndicator,
                    })
                  }
                />
              )}
            </BottomSheetView>
          </>
        </BottomSheet>
      </>
    );
  },
);

export default Custom_Date_Modal;
