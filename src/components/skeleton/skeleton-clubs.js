import React from "react";
import {View, FlatList} from "react-native";
import {ListItem, Skeleton} from "@rneui/themed";

import {ITEM_HEIGHT} from "@src/components/list-item/constant";

export const SkeletonClubsItem = () => (
  <ListItem
    containerStyle={{
      paddingVertical: 10,
      paddingHorizontal: 30,
      height: ITEM_HEIGHT,
    }}>
    <Skeleton circle width={50} height={50} />
    <ListItem.Content>
      <Skeleton width={"80%"} height={16} style={{marginBottom: 5}} />
      <Skeleton width={"50%"} height={14} />
    </ListItem.Content>
  </ListItem>
);

export const SkeletonClubs = ({itemCount = 5}) => {
  return (
    <View style={{flexGrow: 1}}>
      <FlatList
        data={Array.from({length: itemCount})}
        renderItem={SkeletonClubsItem}
        keyExtractor={(_, index) => index.toString()}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};
