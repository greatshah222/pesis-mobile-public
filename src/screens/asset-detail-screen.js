import React from "react";
import {Icon, useTheme} from "@rneui/themed";
import {useTranslation} from "react-i18next";

import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import {useNavigation, useRoute} from "@react-navigation/native";

import {IMAGE_SIZE} from "@src/constants/action";
import {AssetDetail} from "@src/features/vod/components/asset-detail";
import {AssetDetailWrapper} from "@src/features/vod/components/asset-detail-wrapper";

export const AssetDetailScreen = () => {
  const {theme} = useTheme();
  const {params} = useRoute();
  const {t} = useTranslation();
  const navigation = useNavigation();

  const styles = createStyles({theme});

  const {asset} = params;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollViewContainer}>
        <StatusBar hidden />
        <AssetDetailWrapper asset={asset} imageSize={IMAGE_SIZE.POSTER} />

        <AssetDetail asset={asset} />
      </ScrollView>

      <TouchableOpacity
        className="absolute bottom-10 left-0 right-0 mx-5 rounded-lg py-3.5 flex flex-row items-center justify-center z-50"
        onPress={() => navigation.goBack()}
        style={{
          backgroundColor: theme.colors.primary,
        }}>
        <Icon name="arrow-left" type="feather" className="mr-1" />
        <Text
          className="font-semibold text-base"
          style={{
            color: theme.colors.foreground,
          }}>
          {t("shared.goBack")}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

const createStyles = ({theme}) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
    },
    scrollViewContainer: {
      paddingBottom: 100,
      backgroundColor: theme.colors.background,
    },
  });
