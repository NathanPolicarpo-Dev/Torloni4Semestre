import { Text, Touchable, TouchableOpacity, View } from "react-native";
import { TaskItemStyles } from "./TaskItemStyles";


export const TaskItem = () => {
    return (
        <View style={TaskItemStyles.cardBox}>
            <Text Style={TaskItemStyles.TaskItem}> {descricao} - {id}</Text>
            <TouchableOpacity style={[TaskItemStyles.cardButton, TaskItemStyles.cardButtonEditColor]}>
                <Image
                style={TaskItemStyles.cardButtonImage}
                    source={require("../../../assets/edit.png")}
                />
            </TouchableOpacity>
        </View>
    )
}