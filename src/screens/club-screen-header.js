// import React, {useCallback, useState} from "react";
// import {useTheme} from "@rneui/themed";
// import {FlatList, RefreshControl, StyleSheet, View} from "react-native";
// import {SafeAreaView} from "react-native-safe-area-context";
// import {Events} from "@src/features/events/components/events";
// import {AppConfig} from "@src/config";
// import {EVENT_TYPE} from "@src/constants/action";
// import Banners from "@src/features/banners/components/Banners";
// import {useQueryClient} from "@tanstack/react-query";
// import {useRoute} from "@react-navigation/native";

// const EVENTS_SECTIONS = [
//   {key: "banner", type: "banner"},
//   {key: "live", type: EVENT_TYPE.live},
//   {key: "upcoming", type: EVENT_TYPE.upcoming},
//   {key: "past", type: EVENT_TYPE.past},
// ];

// export const ClubScreen = () => {
//   const {theme} = useTheme();

//   const {params} = useRoute();

//   console.log("params", params);

//   const {organizationId} = params?.club;

//   const styles = createStyles(theme);
//   const [refreshing, setRefreshing] = useState(false);
//   const queryClient = useQueryClient();

//   const onRefresh = useCallback(() => {
//     setRefreshing(true);

//     queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEY.GET_GAMES]});
//     queryClient.invalidateQueries({queryKey: [ALL_QUERY_KEY.GET_BANNERS]});

//     setTimeout(() => {
//       setRefreshing(false);
//     }, 2000);
//   }, [queryClient]);

//   const renderItem = ({item}) => {
//     if (
//       item.type === EVENT_TYPE.live ||
//       item.type === EVENT_TYPE.upcoming ||
//       item.type === EVENT_TYPE.past
//     ) {
//       return (
//         <Events
//           key={item.key}
//           organizationId={organizationId}
//           type={item.type}
//         />
//       );
//     }

//     if (item.type === "banner") {
//       return <Banners />;
//     }

//     return null;
//   };

//   return (
//     <SafeAreaView style={styles.container} edges={["top"]}>
//       <FlatList
//         data={EVENTS_SECTIONS}
//         keyExtractor={item => item.key}
//         renderItem={renderItem}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             tintColor={theme.colors.foreground}
//           />
//         }
//         contentContainerStyle={styles.contentContainer}
//       />
//     </SafeAreaView>
//   );
// };

// const createStyles = theme =>
//   StyleSheet.create({
//     container: {
//       flex: 1,
//       backgroundColor: theme.colors.background,
//     },
//     contentContainer: {
//       backgroundColor: theme.colors.background,

//       alignItems: "center",
//       justifyContent: "center",
//     },
//   });

import React, { useCallback, useState } from 'react';

import LinearGradient from 'react-native-linear-gradient';

import { Icon, useTheme } from '@rneui/themed';
import { useNavigation, useRoute } from '@react-navigation/native';

import Animated, {
  Extrapolation,
  interpolate,
  interpolateColor,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

import {
  View,
  TouchableOpacity,
  Image,
  StyleSheet,
  Dimensions,
  StatusBar,
  FlatList,
  RefreshControl,
} from 'react-native';

import { AppConfig } from '@src/config';
import { ALL_QUERY_KEY, EVENT_TYPE, HOME_SECTION_KEY } from '@src/constants/action';
import { useQueryClient } from '@tanstack/react-query';
import { Events } from '@src/features/events/components/events';
import { ORGANIZATION_CONFIG } from '@src/organization-config';

const ImageHeight = 280;
const { width: sWidth } = Dimensions.get('screen');

const EVENTS_SECTIONS = [
  { key: HOME_SECTION_KEY.BANNER, type: HOME_SECTION_KEY.BANNER },
  { key: 'live', type: EVENT_TYPE.live },
  { key: 'upcoming', type: EVENT_TYPE.upcoming },
  { key: 'past', type: EVENT_TYPE.past },
];

export const ClubScreen = () => {
  const { theme } = useTheme();
  const styles = createStyles({ theme });

  const navigation = useNavigation();
  const scrollY = useSharedValue(0);
  const handleScroll = useAnimatedScrollHandler(event => {
    scrollY.value = event.contentOffset.y;
  });

  const [refreshing, setRefreshing] = useState(false);
  const queryClient = useQueryClient();

  const onRefresh = useCallback(async () => {
    setRefreshing(true);

    try {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: [ALL_QUERY_KEY.GET_GAMES] }),
        queryClient.invalidateQueries({
          queryKey: [ALL_QUERY_KEY.GET_BANNERS],
        }),
      ]);
    } finally {
      setRefreshing(false);
    }
  }, [queryClient]);
  const { params } = useRoute();

  const scrollAnimatedStyles = useAnimatedStyle(() => {
    const translateY = interpolate(
      scrollY.value,
      [0, 320],
      [0, -ImageHeight],
      Extrapolation.CLAMP,
    );

    return { transform: [{ translateY }] };
  });
  const headerViewAnimatedStyles = useAnimatedStyle(() => {
    const backgroundColor = interpolateColor(
      scrollY.value,
      [0, 320],
      ['transparent', theme.colors.primary],
    );

    return { backgroundColor };
  });
  const titleAnimatedStyles = fadeIn =>
    useAnimatedStyle(() => {
      const outputRange = fadeIn ? [0, 0, 1] : [1, 0, 0];
      const opacity = interpolate(scrollY.value, [0, 120, 320], outputRange);

      return { opacity };
    });
  const animatedImageStyles = useAnimatedStyle(() => {
    const scale = interpolate(scrollY.value, [0, 320], [1.4, 1], {
      extrapolateRight: Extrapolation.CLAMP,
    });

    return { transform: [{ scale }] };
  });

  const bannerImage = `${AppConfig.BASE_URL_CDN_SUITE_CACHE}/${ORGANIZATION_CONFIG.cacheBaseFolder}/banners/${params?.club?.organizationId}.jpg`;

  const renderItem = ({ item }) => {
    if (
      item.type === EVENT_TYPE.live ||
      item.type === EVENT_TYPE.upcoming ||
      item.type === EVENT_TYPE.past
    ) {
      return (
        <Events
          key={item.key}
          organizationId={params?.club?.organizationId}
          type={item.type}
        />
      );
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <StatusBar translucent backgroundColor={'transparent'} />
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Icon name="chevron-left" color={theme.colors.foreground} />
      </TouchableOpacity>
      <Animated.View style={[styles.headerImage, animatedImageStyles]}>
        <Image
          source={{
            uri: bannerImage,
          }}
          resizeMode="cover"
          style={{
            width: sWidth,
            zIndex: -1,
            flex: 1,
          }}
        />

        <LinearGradient
          colors={['transparent', 'transparent', theme.colors.grey]}
          style={styles.imageOverlay}
        />
      </Animated.View>

      <Animated.View style={scrollAnimatedStyles}>
        <Animated.View style={[styles.headerView, headerViewAnimatedStyles]}>
          <View>
            <Animated.Text style={[styles.title, titleAnimatedStyles(false)]}>
              {params?.club?.name}
            </Animated.Text>
            <Animated.Text
              style={[styles.title2, titleAnimatedStyles(true)]}
              numberOfLines={1}
            >
              {params?.club?.name}
            </Animated.Text>
          </View>
        </Animated.View>
        <Animated.ScrollView
          onScroll={handleScroll}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: ImageHeight }}
          style={{ backgroundColor: theme.colors.background, zIndex: 99 }}
        >
          <View style={styles.innerContainer}>
            <FlatList
              data={EVENTS_SECTIONS}
              keyExtractor={item => item.key}
              renderItem={renderItem}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
              contentContainerStyle={styles.contentContainer}
            />
          </View>
        </Animated.ScrollView>
      </Animated.View>
    </View>
  );
};

const createStyles = ({ theme }) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },

    backButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: theme.colors.grey + '30',
      zIndex: 9999,
      position: 'absolute',
      top: 50,
      left: 20,
      alignItems: 'center',
      justifyContent: 'center',
    },

    headerImage: {
      width: '100%',
      height: ImageHeight,
      justifyContent: 'center',
      alignItems: 'center',
    },

    headerView: {
      width: '100%',
      justifyContent: 'center',
      paddingVertical: 12,
    },
    title: {
      fontSize: 38,
      fontWeight: '600',
      color: theme.colors.foreground,
      marginHorizontal: 20,
      position: 'absolute',
    },
    title2: {
      fontSize: 18,
      fontWeight: '500',
      color: theme.colors.foreground,

      marginHorizontal: 20,
      textAlign: 'center',
      marginTop: 50,
    },
    innerContainer: {
      margin: 20,
    },

    imageOverlay: {
      height: ImageHeight + 50,
      ...StyleSheet.absoluteFillObject,
    },

    contentContainer: {
      paddingBottom: 400,
    },
  });
