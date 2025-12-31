import { FlatList, View } from 'react-native';
import { Skeleton, useTheme } from '@rneui/themed';

import { useIsMobileDevice } from '@src/hooks/use-is-mobile-device';

const CARD_HEIGHT = 100;

export const SkeletonEvents = ({ horizontal = true }) => {
  const { theme } = useTheme();

  const { isMobileDevice } = useIsMobileDevice();

  return (
    <FlatList
      horizontal={horizontal}
      numColumns={isMobileDevice ? 1 : 2}
      data={Array(4).fill(0)}
      keyExtractor={(item, index) => index.toString()}
      renderItem={() => (
        <View
          style={{
            flex: 1, // take equal space in a row
            marginHorizontal: isMobileDevice ? 0 : theme.spacing.sm, // spacing between items
          }}
        >
          <Skeleton
            animation="pulse"
            height={CARD_HEIGHT}
            style={{
              borderRadius: theme.spacing.sm,
            }}
          />
        </View>
      )}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={
        <View
          style={{
            marginHorizontal: horizontal ? theme.spacing.md : 0,
            marginVertical: horizontal ? 0 : theme.spacing.md,
          }}
        />
      }
      showsHorizontalScrollIndicator={false}
    />
  );
};
