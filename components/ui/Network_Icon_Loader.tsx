import { MAJOR_OTHER_NETWORK } from '@/assets';
import { network_icons } from '@/constants/data/general_data/network_icons';
import { Image, StyleSheet, View } from 'react-native';

export const Network_Loader_Icons = ({
  intialValue,
  mainStyle,
  flagIcon,
}: any) => {
  if (intialValue) {
    const network = network_icons?.find(
      (item) => item?.name?.toLowerCase() === intialValue?.toLowerCase()
    );

    if (network) {
      return (
        <View style={[styles.flagIcon, flagIcon]}>
          <Image
            style={{ width: '100%', height: '100%', ...mainStyle }}
            resizeMode="cover"
            source={network?.image}
          />
        </View>
      );
    } else {
      return (
        <View style={[styles.flagIcon, flagIcon]}>
          <Image
            style={{ width: '100%', height: '100%', ...mainStyle }}
            resizeMode="cover"
            source={MAJOR_OTHER_NETWORK}
          />
        </View>
      );
    }
  } else {
    return (
      <View style={[styles.flagIcon, flagIcon]}>
        <Image
          style={{ width: '100%', height: '100%', ...mainStyle }}
          resizeMode="cover"
          source={MAJOR_OTHER_NETWORK}
        />
      </View>
    );
  }
};

const styles = StyleSheet.create({
  flagIcon: {
    borderRadius: 15,
    width: 30,
    height: 30,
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
