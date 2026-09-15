import { TextInput, View } from "react-native-web";
import { FormTaskStyles } from "./FormTaskStyles";
import { Alert, TouchableOpacity } from "react-native";

export const formtask = () => {

    const [taskValue, setTaskValue] = useState("")

    const saveTask = () => {
        console.log(`Texto digitado ${taskValue}`)
        Alert.alert("Adicionar Tarefa", "Tarefa Adicionada!", [{text: "Okk!"}, {text: "Okk!", onPress: () => setTaskValue('Okk 2 Pressed')},])
    }


    return (
        <View style={FormTaskStyles.FrmCadTaskBox}>
            <TextInput 
            style={FormTaskStyles.FrmCadTitle}
            placeholder="Adicione uma tarefa"
            value={taskValue}
            onChangeText={(textoDigitado)=> {
                setTaskValue(textoDigitado)
            }}
        />

         <TouchableOpacity style={FormTaskStyles.formTaskBox}>
            <Text
                    style={FormTaskStyles.taskButtonText}>
                    adicionar
                </Text>
            </TouchableOpacity>

                <Text style={FormTaskStyles.taskButtonText}>
                    {taskValue}
                </Text>

        </View>
    )
}