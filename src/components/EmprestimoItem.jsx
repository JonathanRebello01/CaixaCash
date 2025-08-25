import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/home.styles";
import { COLORS } from "../styles/COLORS";
import { Dimensions } from 'react-native';
import { CATEGORIES } from "../utils/CONSTANTS";


export const EmprestimoItem = ({prazoCliente, item, onDelete, onSimular }) => {
  const category = CATEGORIES.find(cat => cat.id === item.category);
  const iconName = category?.icon || "pricetag-outline";
  const { width, height } = Dimensions.get('window');
  const isSmallScreen = width < 802;
  const isMeiunScreen = width < 770
  const disabled = prazoCliente > item.prazo

  return (<>
    {isSmallScreen ? (

<View style={styles.emprestimoCardSmall} key={item.id}>
  <TouchableOpacity style={styles.closeButton} onPress={() => onDelete(item.id)}>
    <Ionicons name="close" size={24} color={COLORS.expense} />
  </TouchableOpacity>

  <View style={styles.emprestimoHeadersm}>
    <View style={styles.categoryIconContainersm}>
      <Ionicons name={iconName} size={24} color={COLORS.income} />
    </View>
    <Text style={styles.emprestimoTitlesm}>{item.title}</Text>

  </View>

  <View style={styles.detalhessm}>
    <View style={styles.emprestimoLeftsm}>
      <Text style={styles.emprestimoPrazosm}>Prazo: {item.prazo} meses</Text>
      <Text style={styles.emprestimoCategorysm}>Categoria: {!item.category ? "Não definido" : item.category}</Text>
    </View>
  </View>


  <View style={ styles.viewJuros } >
    <Text style={styles.emprestimoAmountsm}>
      Juros: {parseFloat(item.juros).toFixed(2)}% a.a
    </Text>
  </View>

  <TouchableOpacity style={[styles.simularButtonsm, disabled ? { backgroundColor: "black" } : {}]} onPress={() => onSimular(item)}>
    <Text style={[styles.simularButtonTextsm, disabled ? { color: "white" } : {}  ]}>Simular Empréstimo</Text>
  </TouchableOpacity>
</View>

      
)

      :
      (
      <View style={[styles.emprestimoCard, { padding: isMeiunScreen ? 5 : 12, height: 140, justifyContent: "center", alignContent: "center", alignItems: "center" }]} key={item.id}>
        <View style={styles.emprestimoContent}>
          <View style={styles.categoryIconContainer}>
            <Ionicons name={iconName} size={36} color={COLORS.income} />
          </View>

          <View style={styles.emprestimoLeft}>
            <Text style={styles.emprestimoTitle}>{item.title}</Text>
            <Text style={styles.emprestimoCategory}>Categoria: {!item.category ? "Não definido" : item.category}</Text>
            <Text style={styles.emprestimoPrazo}>Prazo: {item.prazo} meses</Text>
          </View>


          <View style={{ flexDirection: "column", marginEnd: 5,}}>
            <TouchableOpacity
              style={[styles.simularButton, disabled ? { backgroundColor: "black" } : {}   ]}
              onPress={() => onSimular(item)}
              

            >
              <Text style={[styles.simularButtonText, disabled ? { color: "white" } : {}   ]}>Simular Empréstimo</Text>
            </TouchableOpacity>
            
            <Text style={styles.emprestimoAmount}>
              Juros: {parseFloat(item.juros).toFixed(2)}%
            </Text>
        </View>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => onDelete(item.id)}
        >
          <Ionicons name="trash-outline" size={30} color={COLORS.expense} />
        </TouchableOpacity>
        </View>
      </View>
      )

    }

</>
      
  );
};
