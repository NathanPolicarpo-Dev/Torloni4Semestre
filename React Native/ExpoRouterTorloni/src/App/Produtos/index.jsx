import { Link } from "expo-router";
import { TouchableOpacity } from "react-native";
import { View } from "react-native/types_generated/index";

export default function Produtos() {
    return (
        <View>
            <Text>"Produtos</Text>
            <TouchableOpacity style={style.button}>
                <Link>
                <Text style={style.buttonText}>Perfil</Text>
                </Link>
            </TouchableOpacity>
        </View>
    )
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff"
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
});