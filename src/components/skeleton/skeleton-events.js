import { FlatList, StyleSheet, View } from 'react-native';
import { Skeleton, useTheme } from '@rneui/themed';

import { useIsMobileDevice } from '@src/hooks/use-is-mobile-device';

const CARD_HEIGHT = 100;
const SKELETON_ITEMS = Array(4).fill(0);

const createRows = (items, columns) => {
  const rows = [];

  for (let index = 0; index < items.length; index += columns) {
    rows.push(items.slice(index, index + columns));
  }

  return rows;
};

export const SkeletonEvents = ({
  horizontal = true,
  useVirtualizedList = true,
}) => {
  const { theme } = useTheme();

  const { isMobileDevice } = useIsMobileDevice();
  const columns = isMobileDevice ? 1 : 2;

  const separatorStyle = {
    width: horizontal ? theme.spacing.md : 0,
    height: horizontal ? 0 : theme.spacing.md,
  };

  const styles = createStyles({ theme, isMobileDevice });

  const renderSkeletonItem = key => (
    <View key={key} style={styles.item}>
      <Skeleton
        animation="pulse"
        height={CARD_HEIGHT}
        style={styles.skeleton}
      />
    </View>
  );

  if (!useVirtualizedList) {
    const rows = createRows(SKELETON_ITEMS, columns);

    return (
      <View style={styles.inlineContainer}>
        {rows.map((row, rowIndex) => (
          <View
            key={`skeleton-row-${rowIndex}`}
            style={[styles.row, rowIndex > 0 && styles.rowSeparator]}
          >
            {row.map((_, itemIndex) =>
              renderSkeletonItem(`skeleton-${rowIndex}-${itemIndex}`),
            )}
            {!isMobileDevice && row.length < columns ? (
              <View key={`skeleton-spacer-${rowIndex}`} style={styles.item} />
            ) : null}
          </View>
        ))}
      </View>
    );
  }

  return (
    <FlatList
      horizontal={horizontal}
      numColumns={isMobileDevice ? 1 : 2}
      scrollEnabled={false}
      data={SKELETON_ITEMS}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ index }) => renderSkeletonItem(`skeleton-list-${index}`)}
      showsVerticalScrollIndicator={false}
      ItemSeparatorComponent={() => <View style={separatorStyle} />}
      showsHorizontalScrollIndicator={false}
    />
  );
};

const createStyles = ({ theme, isMobileDevice }) =>
  StyleSheet.create({
    inlineContainer: {
      flex: 1,
    },
    row: {
      flexDirection: 'row',
    },
    rowSeparator: {
      marginTop: theme.spacing.md,
    },
    item: {
      flex: 1,
      marginHorizontal: isMobileDevice ? 0 : theme.spacing.sm,
    },
    skeleton: {
      borderRadius: theme.spacing.sm,
    },
  });
