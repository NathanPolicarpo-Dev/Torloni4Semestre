import { StyleSheet } from "react-native";

export const TaskItemStyles = StyleSheet.create ({
    cardBox: {
        width: "100%",
        height: 70,
        flexDirection: "row",
        alighItems: "center",
        padding: 15,
        marginBottom: 15,
        backgroundColor: "#31364d",
        borderRadius: 5
    },

    cardText: {
        color: "#fff",
        fontSize: 16,
        flex: 1
    },

    cardButton: {
        width: 45,
        height: 45,
        marginLeft: 10,
        justifyContent: "center",
        alighItems: "center",
        borderWidth: 1,
        borderStyle: "solid",
        borderColor: "#fff",
        borderRadius: 5
    },
    cardButtonImage: {
        
    },
    cardButtonEditColor: {

    },
    cardButtonThashColor: {

    }
})