import Custom_Button from '@/components/ui/buttons/Custom_Button';
import On_Boarding_Render_Item from '@/components/widget/On_Board_Render_Item';
import On_Boarding_Pagination from '@/components/widget/On_Boardng_Pagination';
import on_board_item_data from '@/constants/data/outter_data/on_board_Item_data';
import { on_boarding_styles } from '@/styles/root_styles/on_boarding_styles';
import React from 'react';
import { View } from 'react-native';
import Animated, {
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';

export default function OnboardingScreen() {
  const flatListRef = React.useRef(null);
  const x = useSharedValue(0);
  const flatListIndex = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler((event) => {
    x.value = event.contentOffset.x;
  });

  const onViewableItemsChanged = ({ viewableItems }: any) => {
    if (viewableItems[0]?.index !== null) {
      flatListIndex.value = viewableItems[0].index;
    }
  };

  return (
    // <Pages_Layout_Wrapper>
    <View style={on_boarding_styles.container}>
      {/* <StatusBar barStyle={'light-content'} /> */}
      <Animated.FlatList
        ref={flatListRef}
        onScroll={onScroll} // Ensure this connects to `onScroll`
        data={on_board_item_data}
        renderItem={({ item, index }) => (
          <On_Boarding_Render_Item item={item} index={index} x={x} />
        )}
        keyExtractor={(item: any, index: any) => item.id?.toString()}
        scrollEventThrottle={16}
        horizontal
        bounces={false}
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{
          minimumViewTime: 300,
          viewAreaCoveragePercentThreshold: 10,
        }}
      />

      <View style={on_boarding_styles.bottomContainer}>
        <On_Boarding_Pagination data={on_board_item_data} x={x} />

        <Custom_Button
          flatListRef={flatListRef}
          flatListIndex={flatListIndex}
          dataLength={on_board_item_data.length}
          x={x}
        />
      </View>
    </View>
    // </Pages_Layout_Wrapper>
  );
}
