import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { ScaledSheet } from 'react-native-size-matters';

export const overview_index_styles = ScaledSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },

  container: { flex: 1, zIndex: -100 },

  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: '178@ms',
    width: '290@ms',
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  rowContainer: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginBottom: 40,
  },

  imageWrapper: {
    width: '35@ms',
    height: '35@ms',
    borderRadius: 14,
    backgroundColor: COLORS.lightPreviewBg,
  },

  descriptiontitle: {
    color: COLORS.steelBlue,
  },

  descriptionAmountStyle: {
    fontSize: SIZES.miniSmall,
    color: COLORS.greyLigthText,
  },

  descriptionStyle: { gap: 8 },
  mainContainer: {
    marginTop: 24,
    gap: 14,
  },

  viewAllContainerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  viewAll: {
    fontSize: SIZES.miniSmall,
    textAlign: 'center',
    color: COLORS.Primary,
    fontWeight: '500',
  },

  referralStyle: {
    fontSize: SIZES.miniSmall,
    textAlign: 'center',
  },

  belowCardSections: {
    gap: 30,
  },

  LoaderState: {
    zIndex: 300,
  },

  viewAlign: {
    marginBottom: 10,
    zIndex: 10,
  },

  viewAllAlign: {
    width: '100%',
    zIndex: 10,
  },

  todoContainer: {
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  innerContainerStyle: {
    backgroundColor: COLORS.white,
    width: '31%',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 16,
  },

  rowSpaceBetween: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // backgroundColor: '#000',
    // width: '87%',
    margin: 'auto',
  },

  toDoMenuContainerStyle: {
    width: '31%',
    paddingHorizontal: 10,
    paddingVertical: 14,
  },

  toDoMainContainer: { gap: 0, justifyContent: 'space-between' },
});
