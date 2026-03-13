import AntDesign from '@expo/vector-icons/AntDesign';
import { FlatList, StatusBar, Text, TouchableOpacity, View } from "react-native";

let dados = [
  {
    nome: "Willian"
  },
  {
    nome: "Dario"
  },
  {
    nome: "Jerfeson"
  },
];

export default function Index() {

  function RenderItem({item}) {
    return (
      <View style={{flexDirection: 'row'}}>
        <Text>{item.nome}</Text>
        <TouchableOpacity>
          <AntDesign name="plus-circle" size={24} color="black" />
        </TouchableOpacity>
      </View>
    )
  }

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <StatusBar
        hidden={true}
      />
      <FlatList
        data={dados}
        renderItem={ ({item}) => <RenderItem item={item}/> }
      />
    </View>
  );
}
