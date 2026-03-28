import App_Text from '@/components/ui/Text';
import { Currency_Formatter } from '@/components/widget/CurrencyFormatter';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import global_styles from '@/styles/general_styles/global_style';
import { detail_label_interface } from '@/types/components_types/widget_type';
import { View } from 'react-native';
import { ScaledSheet } from 'react-native-size-matters';

const Detail_Label = ({
  title,
  subtitle,
  rowContainer,
  titleStyle,
  subtitleStyle,
  formatter = false,
  currency,
  sign,
  subtitle_sign,
}: detail_label_interface) => {
  return (
    <View
      style={[global_styles.row, global_styles.rowSpaceBetween, rowContainer]}
    >
      <View style={styles.titleWrapper}>
        <App_Text title={title} style={[styles.title, titleStyle]} />
      </View>

      <View style={styles.subtitleWrapper}>
        {!formatter ? (
          <App_Text title={subtitle} style={[styles.subtitle, subtitleStyle]} />
        ) : (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {sign && (
              <App_Text
                title={subtitle_sign}
                style={[styles.subtitle, subtitleStyle]}
              />
            )}

            <Currency_Formatter
              value={subtitle}
              currency={currency}
              textStlyes={[styles.subtitle, subtitleStyle]}
            />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = ScaledSheet.create({
  titleWrapper: {
    width: '35%',
    alignItems: 'flex-start',
    justifyContent: 'center',
  },

  title: {
    fontSize: SIZES.miniSmall,
    fontWeight: '400',
    color: COLORS.lightBlack,
  },

  subtitleWrapper: {
    width: '63%',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  subtitle: {
    fontSize: SIZES.miniSmall,
    textTransform: 'capitalize',
    fontWeight: '500',
    color: COLORS.steelBlue,
  },
});

export default Detail_Label;
