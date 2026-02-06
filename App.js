import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      <Image
        source={require("./assets/keroppi.gif")}
        style={{ width: 100, height: 100, borderRadius: 15 }}
      />
      <Text style={styles.titulo}>Nathália Nascimento Reis</Text>
      <Text style={styles.subtitulo}>Meu primeiro aplicativo!</Text>
      <View style={styles.imagens}>
        <Image
          source={require("./assets/react.jpg")}
          style={{ width: 100, height: 100, borderRadius: 15 }}
        />
        <Image
          source={{
            uri: "https://play-lh.googleusercontent.com/algsmuhitlyCU_Yy3IU7-7KYIhCBwx5UJG4Bln-hygBjjlUVCiGo1y8W5JNqYm9WW3s=w256",
          }}
          style={{ width: 100, height: 100, borderRadius: 15 }}
        />
      </View>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#5d7563",
    fontSize: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    fontSize: 17,
    color: "#ffffff",
  },
  subtitulo: {
    fontSize: 13,
    color: "#c5ddcc",
  },
  imagens: {
    flexDirection: "row",
    gap: 20,
    marginTop: 15,
  },
});
