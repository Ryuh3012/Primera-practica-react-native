import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Fab from "./components/Fab";

export default function App() {
  const [count, setCount] = useState(10);

  return (
    <View style={styles.container}>

      <Text style={styles.textHuge}> {count} </Text>

      {/* <Pressable
        onPress={() => setCount(count + 1)}
        style={styles.FloatingButton}
        onLongPress={() => setCount(0)}
      >
        <Text style={{ color: "#ffff", fontSize: 20 }}>+1</Text>
      </Pressable> */}
      <Fab label='+1' onLongPress={() => setCount(0)} onPress={() => setCount(count + 1)} position="right" />
      <Fab label='reset' onPress={() => setCount(0)} position="letf" />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  textHuge: {
    fontSize: 120,
    fontWeight: "100",
  },

});
