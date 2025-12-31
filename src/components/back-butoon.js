import {Icon} from "@rneui/themed";
import {StyleSheet, TouchableOpacity} from "react-native";
import {useNavigation} from "@react-navigation/native";

export const BackButton = ({stylesExternal}) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      onPress={() => navigation.goBack()}
      style={[styles.backButton, stylesExternal]}
      className="bg-black/50">
      {/* // HARDCODE COLOR VALUE HERE */}
      <Icon name="chevron-back" type="ionicon" color={"white"} size={28} />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  backButton: {
    position: "absolute",
    top: 40, // adjust for status bar / notch
    left: 15,
    zIndex: 100,
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: "center",
    alignItems: "center",
    // Shadow (iOS)
    shadowColor: "#000",
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
    // Elevation (Android)
    elevation: 5,
  },
});
