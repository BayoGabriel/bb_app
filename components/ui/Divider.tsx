import { COLORS } from '@/constants/Colors';
import { StyleSheet, View } from 'react-native';

interface divider_props {
  style?: any;
}

const Divider: React.FC<divider_props> = ({ style }) => {
  return <View style={[styles.rowSpace, style]} />;
};

const styles = StyleSheet.create({
  rowSpace: {
    height: 1,
    width: '100%',
    backgroundColor: COLORS.paleGray,
  },
});

export default Divider;
