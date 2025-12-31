import React from "react";
import {StyleSheet} from "react-native";
import {Avatar, useTheme, ListItem, Badge} from "@rneui/themed";

import {ITEM_HEIGHT} from "@src/components/list-item/constant";
import {createListStyles} from "@src/components/list-item/styles";

export const SubscriptionItem = ({item, type}) => {
  const {theme} = useTheme();
  const {
    name,
    validFrom,
    validTo,
    price,
    currency,
    productName,
    sellerOrganizationName,
  } = item;

  const styles = createStyles({theme});
  const listStyles = createListStyles({theme, ITEM_HEIGHT: ITEM_HEIGHT});

  const updatedName = name || productName;

  return (
    <ListItem bottomDivider containerStyle={listStyles.secondaryContainer}>
      <Avatar
        rounded
        size="medium"
        icon={{
          name: type === "ticket" ? "ticket" : "shopping-bag",
          type: type === "ticket" ? "material-community" : "feather",
          color: theme.colors.white,
        }}
        containerStyle={{backgroundColor: theme.colors.primary}}
      />
      <ListItem.Content>
        <ListItem.Title style={listStyles.listItemTitle}>
          {updatedName}
        </ListItem.Title>

        {validFrom && validTo ? (
          <ListItem.Subtitle style={listStyles.listItemSubtitle}>
            {new Date(validFrom).toLocaleDateString()} -{" "}
            {new Date(validTo).toLocaleDateString()}
          </ListItem.Subtitle>
        ) : null}
        {sellerOrganizationName ? (
          <ListItem.Subtitle style={listStyles.listItemSubtitle}>
            {sellerOrganizationName}
          </ListItem.Subtitle>
        ) : null}

        <ListItem.Subtitle style={[listStyles.listItemSubtitle, styles.price]}>
          <Badge value={`${currency} ${price}`} status={"primary"} />
        </ListItem.Subtitle>
      </ListItem.Content>
    </ListItem>
  );
};

const createStyles = ({theme}) =>
  StyleSheet.create({
    price: {
      marginVertical: theme.spacing.md,
    },
  });
