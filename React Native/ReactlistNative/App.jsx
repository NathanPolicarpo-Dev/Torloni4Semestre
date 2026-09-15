import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-web';

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={style.safeArena} contentContainerStyle={style.content}>
        <ScrolllView style={style.container}>
          <Text
            style={style.text}>Bem vindo!
          </Text>
          <Text
            style={style.text}>Bem vindo!
          </Text>
          <Text
            style={style.text}>Bem vindo!
          </Text>
          <Text
            style={style.text}>Bem vindo!
          </Text>

          <Text
            style={style.text} > Nathan
          </Text>
          <StatusBar style="auto" />
        </ScrolllView>
      </SafeAreaView>
    </SafeAreaProvider>

  );
}

const style = Styleheet.create({
  safeArena: {
  },
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  content: {
    alightItems: "center",
    justifyContent: "center",
    padding: 20
  },
  text: {
    fontSize: 30,
    marginBottom: 20,


  }

})








// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#fff',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });
