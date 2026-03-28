import App_Text from '@/components/ui/Text';
import { COLORS } from '@/constants/Colors';
import { SIZES } from '@/constants/font_size';
import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import { PieChart } from 'react-native-chart-kit';

export interface visual_insights_type {
  inflow: number;
  outflow: number;
}
const Visual_Insights = ({ inflow, outflow }: visual_insights_type) => {
  const data = [
    {
      name: 'Inflow',
      amount: inflow,
      color: '#63B3FF',
      legendFontColor: '#333',
      legendFontSize: 12,
    },
    {
      name: 'Outflow',
      amount: outflow,
      color: '#FF8A8A',
      legendFontColor: '#333',
      legendFontSize: 12,
    },
  ];

  const screenWidth = Dimensions.get('window').width;

  return (
    <View style={styles.container}>
      <App_Text
        title="Visual Insights"
        style={{
          fontWeight: '500',
          fontSize: SIZES.miniSmall,
          color: COLORS.greyBlue,
          marginBottom: 15,
        }}
      />
      <PieChart
        data={data}
        width={screenWidth - 60}
        height={200}
        chartConfig={{
          backgroundColor: '#fff',
          backgroundGradientFrom: '#fff',
          backgroundGradientTo: '#fff',
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        accessor={'amount'}
        backgroundColor={'transparent'}
        paddingLeft={'15'}
        center={[0, 0]}
        absolute
        hasLegend={true}
      />
    </View>
  );
};

export default Visual_Insights;

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginTop: 15,
    elevation: 3,
  },
});
