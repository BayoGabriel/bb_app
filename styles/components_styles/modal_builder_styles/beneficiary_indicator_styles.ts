import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const beneficiary_indicator_styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.white,
    flexDirection: 'column',
    width: '100%',
  },
  beneficiary: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
  },
  buttonRow: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 20,
    paddingHorizontal: 20,
  },
  contentDetailsWrapperStyles: {
    backgroundColor: COLORS.snowWhite,
    borderWidth: 1,
    borderColor: COLORS.snowWhite,
  },

  contentDetailsTextOne: { fontSize: SIZES.medium, fontWeight: '500' },

  contentDetailsTextTwo: { fontSize: SIZES.small, fontWeight: '400' },
});
