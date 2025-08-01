import { FlatList, type ViewToken } from 'react-native';
import MainContent from './MainContent';
import { OnboardingSlides } from '../slides';

type Props = {
  data: OnboardingSlides;
  width: number;
  smallHeight?: boolean;
  onViewableItemsChanged: (info: {
    viewableItems: Array<ViewToken>;
    changed: Array<ViewToken>;
  }) => void;
  flatListRef: any;
};

export default function Flatlist({
  data,
  width,
  onViewableItemsChanged,
  flatListRef,
  smallHeight,
}: Props) {
  return (
    <FlatList
      data={data}
      pagingEnabled
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <MainContent item={item} width={width} smallHeight={smallHeight} />}
      ref={flatListRef}
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={{ viewAreaCoveragePercentThreshold: 100 }}
      initialNumToRender={1}
      extraData={width}
    />
  );
}
