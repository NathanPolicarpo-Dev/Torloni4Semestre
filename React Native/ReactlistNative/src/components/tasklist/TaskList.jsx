import { ScrollView } from "react-native"
import { TaskListStyle } from "./TaskListStyle"

export const TaskList = () => {

    const [listaTarefas, setListaTarefas] = useState([])


    const getTask = async () => {
        try {
            
        } catch (error) {
            console.log("Deu Ruim na chamada da api");
            console.log(error);
        }
    }

    return (
        <ScrollView style={TaskListStyle.taskListContainer}>
            {
                // listaTarefas.map((tarefa)) =>{
                //     return(
                //         <TaskItem dados={tarefa}/>
                //     )
                // }
            }
        </ScrollView>
    )
}