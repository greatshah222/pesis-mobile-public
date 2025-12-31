// import {CastButton, useRemoteMediaClient} from "react-native-google-cast";

// export function CastNewBishal() {
//   // This will automatically rerender when client is connected to a device
//   // (after pressing the button that's rendered below)
//   const client = useRemoteMediaClient();

//   if (client) {
//     // Send the media to your Cast device as soon as we connect to a device
//     // (though you'll probably want to call this later once user clicks on a video or something)
//     client.loadMedia({
//       mediaInfo: {
//         contentUrl:
//           "https://commondatastorage.googleapis.com/gtv-videos-bucket/CastVideos/mp4/BigBuckBunny.mp4",
//         contentType: "video/mp4",
//         metadata: {
//           images: [
//             {
//               url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/CastVideos/images/480x270/BigBuckBunny.jpg",
//             },
//           ],
//           title: "Big Buck Bunny",
//           subtitle:
//             "A large and lovable rabbit deals with three tiny bullies, led by a flying squirrel, who are determined to squelch his happiness.",
//           studio: "Blender Foundation",
//           type: "movie",
//         },
//         streamDuration: 596, // seconds
//       },
//       startTime: 10, // seconds
//     });
//   }

//   // This will render native Cast button.
//   // When a user presses it, a Cast dialog will prompt them to select a Cast device to connect to.
//   return <CastButton style={{width: 100, height: 100, tintColor: "black"}} />;
// }

import React from "react";
import {View, Button, StyleSheet, Text} from "react-native";
import GoogleCast, {
  CastButton,
  useCastState,
  useRemoteMediaClient,
  useCastSession,
} from "react-native-google-cast";
import {useAutoCast} from "../hooks/use-auto-cast";

export function CastNewBishal() {
  const castState = useCastState(); // CONNECTED, NOT_CONNECTED, CONNECTING
  const castSession = useCastSession();
  const remoteClient = useRemoteMediaClient();

  const castMedia = () => {
    if (!remoteClient) {
      console.warn("No Cast client available");
      return;
    }

    remoteClient
      .loadMedia({
        mediaInfo: {
          contentUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/CastVideos/mp4/BigBuckBunny.mp4",
          contentType: "video/mp4",
          streamDuration: 596, // in seconds

          metadata: {
            type: "movie",
            title: "Big Buck Bunny",
            subtitle:
              "A large and lovable rabbit deals with three tiny bullies, led by a flying squirrel.",
            studio: "Blender Foundation",
            images: [
              {
                url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/CastVideos/images/480x270/BigBuckBunny.jpg",
              },
            ],
          },
        },
        startTime: 0, // start from beginning
      })
      .then(() => {
        GoogleCast.showExpandedControls();
      })
      .catch(err => {
        console.error("Failed to load media:", err);
      });
  };

  const stopCasting = () => {
    if (castSession) {
      GoogleCast.getSessionManager().endCurrentSession(true);
    }
  };

  //   useAutoCast({
  //   videoUrl:
  //     "https://commondatastorage.googleapis.com/gtv-videos-bucket/CastVideos/mp4/BigBuckBunny.mp4",

  //   contentType: "video/mp4",

  //   title: "Big Buck Bunny",
  //   subtitle:
  //     "A large and lovable rabbit deals with three tiny bullies, led by a flying squirrel.",
  //   duration: 596,
  //   startTime: 20,
  // });

  return (
    <View style={styles.container}>
      {/* Cast Button (required for proper discovery) */}
      <CastButton style={styles.castButton} />

      <Button
        title={
          castState === "connected" ? "Device connected" : "Connect to Device"
        }
        onPress={() => GoogleCast.showCastDialog()}
      />

      <Text>state{castState}</Text>

      {/* {castState === "connected" && (
        <>
          <Button title="Load Media" onPress={castMedia} />
          <Button title="Stop Casting" onPress={stopCasting} />
        </>
      )} */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  castButton: {
    width: 30,
    height: 30,
    tintColor: "black", // Optional
    marginBottom: 20,
  },
});
