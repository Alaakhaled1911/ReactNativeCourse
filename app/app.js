import { useState } from "react";
import { Button, Image, StyleSheet, Text, TextInput, View } from "react-native";
const LotsOfStyles = () => {
  const [isLoad, setIsLoad] = useState(false);
  const [text, setText] = useState("alaa");
  //onLayout? function is called when the layout of the view changes
  const [layout, setLayout] = useState({});
  const HandleLayout = (event) => {
    const { layout } = event.nativeEvent;
    setLayout(layout);
  };
  // console.log(layout);
  //pointerEvents="none" makes the view and its children not respond to touch events

  //accessible label ? a bolean prop that indicates whether the view is an accessibility element

  //accessibilityLabel for screen readers

  //ellipsizeMode for text truncation (middle, head, tail, clip)

  //numberOfLines to limit the number of lines in a text component
  return (
    <View
      style={styles.container}
      onLayout={HandleLayout}
      accessible
      accessibilityLabel="This is a container"
    >
      <Image
        onLoad={() => setIsLoad(true)}
        resizeMode="cover"
        source={{
          uri: "https://reactnative.dev/docs/assets/p_cat1.png",
        }}
        defaultSource={require("../assets/images/favicon.png")}
        style={{ width: 200, height: 200 }}
      />
      {!isLoad && <Text>Loading...</Text>}
      <Image
        source={require("../assets/images/favicon.png")}
        style={{ width: 20, height: 20 }}
      />

      <Text style={styles.navy} numberOfLines={1} ellipsizeMode="middle">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry. Lorem Ipsum has been the industrys standard dummy text ever
        since the 1500s, when an unknown printer took a galley of type and
        scrambled it to make a type specimen book. It has survived not only five
        centuries, but also the leap into electronic typesetting, remaining
        essentially unchanged. It was popularised in the 1960s with the release
        of Letraset sheets containing Lorem Ipsum passages, and more recently
        with desktop publishing software like Aldus PageMaker including versions
        of Lorem Ipsum.
      </Text>
      <TextInput
        style={{
          padding: 10,
          backgroundColor: "pink",
          margin: 10,
          fontSize: 20,
        }}
        placeholder="Type here to translate!"
        placeholderTextColor="white"
        autoCapitalize="words"
        autoCorrect={true}
        onChangeText={(newText) => setText(newText)}
        defaultValue={text}
      />
      <Text style={{ padding: 10, fontSize: 42 }}>{text}</Text>
      <Button title="Press me" onPress={() => console.log("Text pressed")} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    alignItems: "center",
  },

  navy: {
    color: "navy",
  },
});

export default LotsOfStyles;
