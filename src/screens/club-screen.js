import React, {useCallback, useState} from "react";

import {useTheme} from "@rneui/themed";
import {useRoute} from "@react-navigation/native";
import {useQueryClient} from "@tanstack/react-query";
import {StyleSheet, FlatList, RefreshControl, View} from "react-native";

import {AppConfig} from "@src/config";
import {EVENT_TYPE} from "@src/constants/action";
import {BackButton} from "@src/components/back-butoon";
import {Events} from "@src/features/events/components/events";
import {BannerClub} from "@src/features/banners/components/banner-club";

export const ClubScreen = () => {
  const {theme} = useTheme();
  const styles = createStyles({theme});

  const [refreshing, setRefreshing] = useState(false);
  const queryClient = useQueryClient();

  const onRefresh = useCallback(() => {
    setRefreshing(true);

    queryClient.invalidateQueries({queryKey: ["get-games"]});
    queryClient.invalidateQueries({queryKey: ["get-banners"]});

    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, [queryClient]);
  const {params} = useRoute();

  const organizationId = params?.club?.organizationId;

  const bannerImage = `${AppConfig.BASE_URL_CDN_SUITE_CACHE}/${AppConfig.organization.SUITE_CACHE_BASE_FOLDER}/banners/${organizationId}.jpg`;

  const EVENTS_SECTIONS = [
    {key: "banner", type: "banner"},
    {key: "live", type: EVENT_TYPE.live},
    {key: "upcoming", type: EVENT_TYPE.upcoming},
    {key: "past", type: EVENT_TYPE.past},
  ];

  const renderItem = ({item}) => {
    if (item.type === "banner") {
      return <BannerClub bannerImage={bannerImage} name={params?.club?.name} />;
    }
    if (
      item.type === EVENT_TYPE.live ||
      item.type === EVENT_TYPE.upcoming ||
      item.type === EVENT_TYPE.past
    ) {
      return (
        <View className="app-container">
          <Events
            key={item.key}
            organizationId={organizationId}
            type={item.type}
          />
        </View>
      );
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <BackButton />
      <FlatList
        data={EVENTS_SECTIONS}
        keyExtractor={item => item.key}
        renderItem={renderItem}
        ItemSeparatorComponent={<View className="my-5" />}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={theme.colors.foreground}
          />
        }
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      />
    </View>
  );
};

const createStyles = ({theme}) =>
  StyleSheet.create({
    contentContainer: {
      paddingBottom: 100,
      backgroundColor: theme.colors.background,
    },

    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
      position: "relative",
    },
  });
