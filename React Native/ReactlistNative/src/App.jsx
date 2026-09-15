
import { View } from "react-native"
import { SafeAreaProvider, StatusBar } from "react-native"
import { StatusBar } from 'expo-status-bar';
import { Styles } from "./Styles.js"
import { Header } from "./components/formtask"
import { FormTask } from "./components/formtask/FormTask.jsx"

function App() {
    return (
        <SafeAreaProvider>
            <SafeAreaView >
                <View style={Styles.container}>
                    <Header />
                    <FormTask />

                    <StatusBar style="auto" />
                </View>
            </SafeAreaView>
        </SafeAreaProvider>

    );
}



export default App