import { COLORS } from '@/constants/Colors';
import { web_view_modal_styles } from '@/styles/components_styles/modal_styles/web_view_modal_styles';
import { privacy_modal_interface } from '@/types/components_types/widget_type';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import React, { forwardRef, memo, useCallback } from 'react';
import { moderateScale } from 'react-native-size-matters';
import { WebView } from 'react-native-webview';
import WebViewCloseModalHeader from '../widget/Web_View_Close_Modal_Header';

const Web_View_Modal = forwardRef<BottomSheet, privacy_modal_interface>(
  ({ ComponentStyle, uri, onDismiss, modalRef }, ref) => {
    return (
      <BottomSheet
        ref={ref}
        index={-1}
        snapPoints={[ComponentStyle]}
        // keyboardBlurBehavior={'restore'}
        backgroundStyle={{
          backgroundColor: COLORS.white,
          borderRadius: 30,
        }}
        onClose={onDismiss}
        enableOverDrag={false}
        containerStyle={{
          margin: moderateScale(0),
          borderRadius: 30,
        }}
        animateOnMount={true}
        backdropComponent={useCallback(
          (props: any) => (
            <BottomSheetBackdrop
              appearsOnIndex={0}
              disappearsOnIndex={-1}
              {...props}
            />
          ),
          []
        )}
      >
        <BottomSheetView style={web_view_modal_styles.container}>
          <WebViewCloseModalHeader modalRef={modalRef} />

          <WebView
            // nestedScrollEnabled={true}
            allowsInlineMediaPlayback={true}
            mediaPlaybackRequiresUserAction={false}
            allowsFullscreenVideo={false}
            style={web_view_modal_styles.topAllContent}
            source={{
              uri: uri,
            }}
          />
        </BottomSheetView>
      </BottomSheet>
    );
  }
);

export default memo(Web_View_Modal);
