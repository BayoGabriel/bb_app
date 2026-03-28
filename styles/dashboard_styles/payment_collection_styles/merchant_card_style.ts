import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { StyleSheet } from 'react-native';

export const merchant_card_style = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    paddingVertical: 14,
    borderRadius: 12,
    width: '100%',
    marginTop: SIZES.xSmall,
    gap: 20,
  },

  dot: {
    backgroundColor: COLORS.greyBlue,
    width: 3,
    height: 3,
    borderRadius: '50%',
  },

  headerRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },

  headerRow1: { flexDirection: 'row', alignItems: 'center', gap: 5 },

  logo: { width: SIZES.maxLarge, height: SIZES.maxLarge, borderRadius: 200 },

  logoWrapper: { width: '100%', height: '100%', borderRadius: 200 },

  logo_level: {
    width: SIZES.xlmxxmLarge,
    height: SIZES.xlmxxmLarge,
    borderRadius: 200,
  },

  textContainer: { flexGrow: 1, gap: 5 },

  title: { fontSize: SIZES.xmedium, fontWeight: 600, color: COLORS.greyBlue },

  subtitle: { fontSize: SIZES.small, color: COLORS.greyBlue, fontWeight: 400 },

  paymentInfo: { alignItems: 'center', gap: 8 },
  amountLabel: {
    fontSize: SIZES.small,
    color: COLORS.lightBlack,
    // marginBottom: 4,
  },
  amountValue: { fontSize: SIZES.xmedium, fontWeight: 600, marginBottom: 8 },
  orderTag: { backgroundColor: COLORS.snowWhite, borderRadius: 8 },
  orderText: { fontSize: SIZES.small, color: COLORS.lightBlack },
});
