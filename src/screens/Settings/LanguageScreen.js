import React from "react";
import {FlatList, StyleSheet, View} from "react-native";
import {useTranslation} from "react-i18next";
import {Icon, ListItem, useTheme} from "@rneui/themed";
import {useNavigation} from "@react-navigation/native";

import {createListStyles} from "@src/components/list-item/styles";

const items = [
  {
    id: "english",
    label: "English",
    code: "en",
  },
  {
    id: "suomi",
    label: "Suomi",
    code: "fi",
  },
];

export const LanguageScreen = () => {
  const {theme} = useTheme();
  const {i18n} = useTranslation();
  const {goBack} = useNavigation();

  const styles = createStyles({theme});
  const listStyles = createListStyles({theme, ITEM_HEIGHT: 60});

  return (
    <View style={styles.container} className="app-container">
      <FlatList
        data={items}
        keyExtractor={item => item?.id}
        renderItem={({item}) => {
          const {id, label, code} = item;
          const isSelected = i18n.language === code;

          return (
            <ListItem
              key={id}
              onPress={() => {
                i18n.changeLanguage(code);
                goBack();
              }}
              bottomDivider
              containerStyle={listStyles.secondaryContainer}>
              <ListItem.Content>
                <ListItem.Title style={listStyles.listItemTitle}>
                  {label}
                </ListItem.Title>
              </ListItem.Content>

              {isSelected && (
                <Icon
                  type="feather"
                  name="check-circle"
                  size={16}
                  color={theme.colors.foreground}
                />
              )}
            </ListItem>
          );
        }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

const createStyles = ({theme}) =>
  StyleSheet.create({
    container: {
      backgroundColor: theme.colors.background,
      flex: 1,
    },
  });
