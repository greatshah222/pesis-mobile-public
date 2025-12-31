import { useTheme } from '@rneui/themed';
import { StyleSheet, View } from 'react-native';
import React from 'react';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedRef,
} from 'react-native-reanimated';

import { data } from '@src/features/onboarding/constant';
import { OnboardingItem } from '@src/features/onboarding/components/onboarding-item';
import { CustomButton } from '@src/features/onboarding/components/custom-button';
import { Pagination } from '@src/features/onboarding/components/pagination';

export const OnboardingScreen = () => {
  const flatListRef = useAnimatedRef();
  const x = useSharedValue(0);
  const flatListIndex = useSharedValue(0);
  const { theme } = useTheme();

  const styles = createStyles({ theme });

  const onViewableItemsChanged = ({ viewableItems }) => {
    if (viewableItems?.[0]?.index !== null) {
      flatListIndex.value = viewableItems?.[0]?.index;
    }
  };

  const onScroll = useAnimatedScrollHandler({
    onScroll: event => {
      x.value = event.contentOffset.x;
    },
  });

  return (
    <View style={styles.container}>
      <Animated.FlatList
        ref={flatListRef}
        onScroll={onScroll}
        data={data}
        renderItem={({ item, index }) => {
          return <OnboardingItem item={item} index={index} x={x} />;
        }}
        keyExtractor={item => item.id.toString()}
        scrollEventThrottle={16}
        horizontal={true}
        bounces={false}
        pagingEnabled={true}
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{
          minimumViewTime: 300,
          viewAreaCoveragePercentThreshold: 10,
        }}
      />
      <View style={styles.bottomContainer}>
        <Pagination data={data} x={x} />
        <CustomButton
          flatListRef={flatListRef}
          flatListIndex={flatListIndex}
          dataLength={data.length}
          x={x}
        />
      </View>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    bottomContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.xl,
      position: 'absolute',
      bottom: theme.spacing.lg,
      left: 0,
      right: 0,
    },
  });
