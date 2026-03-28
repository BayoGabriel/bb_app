import { Default_Bank_Icon } from '@/assets';
import { Bank_Icons } from '@/constants/bank_icons';
import { Image, StyleSheet, View } from 'react-native';

export const Bank_Loader_Icon = ({
  intialValue,
  mainStyle,
  flagIcon,
  image,
}: any) => {
  if (intialValue) {
    const network: any = Bank_Icons?.find(
      (item) => item?.name?.toLowerCase() === intialValue?.toLowerCase()
    );

    if (network) {
      return (
        <View style={(styles.flagIcon, flagIcon)}>
          <Image
            style={[{ width: '100%', height: '100%' }, mainStyle]}
            resizeMode="cover"
            source={network?.icon}
          />
        </View>
      );
    } else if (image) {
      <View style={(styles.flagIcon, flagIcon)}>
        <Image
          style={[{ width: '100%', height: '100%' }, mainStyle]}
          resizeMode="cover"
          source={{ uri: image }}
        />
      </View>;
    } else {
      return (
        <View style={[styles.flagIcon, flagIcon]}>
          <View style={[{ width: 18, height: 18 }, mainStyle]}>
            <Default_Bank_Icon />
          </View>
        </View>
      );
    }
  } else {
    return (
      <View style={[styles.flagIcon, flagIcon]}>
        <Default_Bank_Icon />
      </View>
    );
  }
};

const styles = StyleSheet.create({
  flagIcon: {
    borderRadius: 15,
    width: 20,
    height: 20,
    // borderWidth: 1,
    overflow: 'hidden',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },

  flagIconIcons: {
    width: '40%',
    height: '50%',
    borderWidth: 1,
    overflow: 'hidden',
    flexDirection: 'column',
    justifyContent: 'center',
  },
});
