// SimuleCard.js
import React, { useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { styles } from "../styles/home.styles";
import { COLORS } from "../styles/COLORS";
import { Ionicons } from "@expo/vector-icons";

export const SimuleCard = ({onChangeValor, onChangeMeses}) => {
  const [valor, setValor] = React.useState("");
  const [meses, setMeses] = React.useState();
  const parcela = valor && meses ? (parseFloat(valor) / meses).toFixed(2) : null;

  useEffect(() => {
    onChangeValor?.(valor);
  }, [valor]);
  
  useEffect(() => {
    onChangeMeses?.(meses);
  }, [meses]);
  

  
  return (
    <View style={styles.simuleCard}>
      <Text style={styles.simuleTitle}>Dados para a simulação</Text>
         <Text style={styles.helperText}>
          Informe o valor e o prazo em meses para simular seu empréstimo.
        </Text>
      

      <View style={styles.inputRow}>

        {/* Input de Valor */}
       <View style={styles.valorInputContainer}>
          <Text style={styles.currencySymbol}>R$:</Text>
          <TextInput
            style={styles.valorInpt}
            placeholder="0,00"
            placeholderTextColor={COLORS.income}
            value={valor}
            onChangeText={(text) => {
              const numericText = text.replace(/[^0-9.]/g, '');
          
              const parts = numericText.split('.');
              if (parts.length > 2) return;
          
              setValor(numericText);
            }}
              keyboardType="numeric"
          />
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Picker de Meses */}
           <View style={styles.mesesSelector}>
            <Text style={styles.textSelector}>
              Qual é o seu prazo de pagamento?
            </Text>
          
            <View style={styles.inputContainerMeses}>
             
              <Picker
                selectedValue={meses}
                onValueChange={(itemValue) => setMeses(itemValue)}
                style={styles.picker}
                dropdownIconColor={COLORS.textLight}
              >
                <Picker.Item label="Selecione o prazo" value="" /> 
                {Array.from({ length: 411 }, (_, i) => i + 10).map((mes) => (
                  <Picker.Item key={mes} label={`${mes} meses`} value={mes.toString()} />
                ))}
              </Picker>
            </View>
          </View>
      </View>


{/* Chips de valores rápidos */}
<View style={styles.quickValues}>
  {["500", "1000", "5000", "10000"].map((v) => (
    <TouchableOpacity
      key={v}
      onPress={() => {
        const atual = parseInt(valor || "0");
        const novo = atual + parseInt(v);
        setValor(String(novo));
      }}
      style={styles.chip}
    >
      <Text style={styles.chipText}>+ R$ {parseInt(v).toLocaleString()}</Text>
    </TouchableOpacity>
  ))}
</View>


         {/* Pré-visualização */}
      <View style={styles.previewBox}>
        <Text style={styles.previewText}>Valor: {valor ? `R$ ${valor}` : "—"}</Text>
        <Text style={styles.previewText}>Prazo: {meses} meses</Text>
        {parcela && (
          <Text style={styles.previewHighlight}>Parcela sem juros: R$ {parcela}</Text>
        )}
      </View>

      {/* Botão Simular */}
      {/* <TouchableOpacity
        style={styles.simularButton}
        onPress={() => onSimular?.({ valor, meses })}
      >
        <Text style={styles.simularButtonText}>Simular</Text>
      </TouchableOpacity> */}

   {/* Botão Limpar */}
<TouchableOpacity
  style={styles.clearButton}
  onPress={() => {
    setValor("");
    setMeses(10);
  }}
>
    <Ionicons name="trash-outline" size={18} color="#fff" />
  <Text style={styles.clearButtonText}>Limpar</Text>
</TouchableOpacity>
    </View>
  );


 

};
