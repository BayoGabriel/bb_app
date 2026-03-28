import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import { transaction_history_card_types } from '@/types/components_types/widget_type';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

const Transaction_History_Card = ({
  image,
  imageContainerStyle,
  imageStyle,
  iconWrapperStyle,
  addedTextStyle,
  textStatusStyle,
  title,
  date,
  amount,
  status,
  descriptionAmount,
  descriptiontitle,
  containerStyle,
  descriptionStyle,
  detailsContentStye,
  onPress,
  symbol,
  imageTransaction,
  imageTransaction_function = true,
  entryState,
  entry,
}: transaction_history_card_types) => {
  return (
    <Pressable onPress={onPress} style={[styles.container, containerStyle]}>
      <View style={[styles.imageOuterContainer, imageContainerStyle]}>
        <View style={[styles.imageContainer, imageContainerStyle]}>
          <>{image}</>
        </View>
      </View>

      <View style={[styles.detailsContent, detailsContentStye]}>
        <View style={[styles.description, descriptionStyle]}>
          <App_Text
            title={title}
            style={[styles.descriptiontitle, descriptiontitle]}
          />

          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <App_Text
              title={`${entryState}`}
              style={[
                styles.addedText,
                entryState === '+'
                  ? styles.addedTextSuccess
                  : styles.addedTestDelete,
                addedTextStyle,
              ]}
            />

            <Currency_Formatter
              value={amount?.toString()}
              currency={`${symbol}`}
              textStlyes={[
                styles.addedText,
                entryState === '+'
                  ? styles.addedTextSuccess
                  : styles.addedTestDelete,
                addedTextStyle,
              ]}
            />
          </View>
        </View>

        <View style={[styles.iconWrapperStyle, iconWrapperStyle]}>
          <View style={styles.descriptionWrapper}>
            {imageTransaction_function && (
              <View style={styles.descriptionWrapperImage_State}>
                {imageTransaction}
              </View>
            )}

            <App_Text
              title={date}
              style={[styles.descriptionAmount, descriptionAmount]}
            />

            <View style={styles.descriptionAmountRepresentWrapper}>
              <App_Text
                title={entry}
                style={[styles.descriptionAmountRepresent]}
              />
            </View>
          </View>

          <App_Text
            title={status}
            style={[styles.textStatus, textStatusStyle]}
          />
        </View>
      </View>
    </Pressable>
  );
};

export default Transaction_History_Card;

const styles = StyleSheet.create({
  container: {
    borderRadius: 24,
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 13,
    width: '100%',
  },

  detailsContent: {
    // flexDirection: 'row',
    // alignItems: 'center',
    gap: '8@s',
    flexGrow: 1,
  },

  descriptionWrapper: {
    // borderWidth: 1,
    paddingHorizontal: 6,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
    backgroundColor: COLORS.frostWhiteBgSubb,
    borderRadius: SIZES.miniSmall,
  },

  description: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },

  descriptiontitle: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.steelBlue,
    // lineHeight: '16@s'
  },

  descriptionAmount: {
    fontSize: SIZES.xlSmall,
    fontWeight: '400',
    // lineHeight: '16@s',
    color: COLORS.greyLigthText,
  },

  descriptionAmountRepresentWrapper: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 16,
  },

  descriptionAmountRepresent: {
    fontSize: SIZES.xlmajorSmall,
    fontWeight: '400',
    // lineHeight: '18@s',
    color: COLORS.steelBlue,
  },

  descriptionWrapperImage_State: {
    width: 16,
    height: 16,
  },

  image: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },

  imageOuterContainer: {
    width: 50,
    height: 50,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },

  imageContainer: {
    width: 35,
    height: 35,
    borderRadius: 200,
    // backgroundColor: COLORS.paleSkyBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },

  iconWrapperStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  addedText: {
    fontSize: SIZES.small,
    fontWeight: '500',
    color: COLORS.turquoiseGreen,
  },

  addedTextSuccess: { color: COLORS.turquoiseGreen },

  addedTestDelete: { color: COLORS.midnightBlue },

  textStatus: {
    fontSize: SIZES.xSmall,
    fontWeight: '400',
    color: COLORS.lightBlack,
    textTransform: 'capitalize',
    marginTop: 6,
  },
});
