import React from 'react';
import { FlatList, View } from 'react-native';

import { CategoryTitle } from '@src/components/category-title';
import { EventRecordingItem } from '@src/features/events/components/event-recording-item';

export const EventRecordings = ({ game, recordings }) => {
  const secret = game?.currentOrganization?.secret;

  if (!secret) return null;

  return (
    <View className="flex-1 my-5 mx-5">
      <CategoryTitle title={'All recordings '} showViewAll={false} />

      <FlatList
        data={recordings}
        horizontal
        bounces={false}
        keyExtractor={(item, index) => item.id?.toString() || index.toString()}
        renderItem={({ item }) => (
          <EventRecordingItem
            assetId={item?.assetId}
            organizationId={game?.organizationId}
            secret={secret}
          />
        )}
        onEndReachedThreshold={0.5}
        ItemSeparatorComponent={<View className="mx-2" />}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};
