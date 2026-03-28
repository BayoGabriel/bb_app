import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const voice_call_modal_styles = ScaledSheet.create({
  contentContainer: {
    position: 'relative',
    gap: '20@ms',
  },

  control_center: {
    height: '100%',
    paddingHorizontal: 24,
    position: 'relative',
    alignItems: 'center',
  },

  contentContainerWrapper: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },

  control_button_wrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  contentContainerWrapperBottom: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  topArea: { alignItems: 'center', justifyContent: 'center', gap: 15 },

  topAreaImage: { height: '48@ms', width: '48@ms' },

  topAreaImageImage: { width: '100%', height: '100%', borderRadius: 200 },

  topAreaTextView: {
    width: '60%',
  },

  topAreaText: {
    fontSize: SIZES.xmedium,
    fontWeight: '600',
    color: COLORS.midnightBlue,
    textAlign: 'center',
  },

  midArea: {
    gap: 12,
  },

  midAreaTopText: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.lightBlack,
    textAlign: 'center',
    // lineHeight: 20
  },

  midAreaContent: {
    backgroundColor: COLORS.PaleColor,
    paddingVertical: 8,
    borderRadius: 8,
  },

  midAreaContentText: {
    fontSize: SIZES.small,
    fontWeight: '400',
    color: COLORS.Primary,
    textAlign: 'center',
  },

  buttonContent: {
    width: '45%',
    backgroundColor: COLORS.Primary,
    marginHorizontal: 10,
    marginBottom: 25,
  },

  buttonContentCancel: {
    width: '40%',
    backgroundColor: COLORS.lightBlueBackground,
  },
});
