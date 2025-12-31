import {useTheme} from "@rneui/themed";
import {ActivityIndicator, View} from "react-native";

export const PlayerLoading = () => {
  const {theme} = useTheme();

  return (
    <View
      className={"flex-1 justify-center items-center"}
      style={{
        backgroundColor: theme.colors.black,
      }}>
      <ActivityIndicator animating color={theme.colors.white} />
    </View>
  );
};
