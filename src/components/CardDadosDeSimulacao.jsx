import React, { useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Picker } from "@react-native-picker/picker";
import { styles } from "../styles/home.styles";
import { COLORS } from "../styles/COLORS";
import { Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export const CardDadosDeSimulacao = ({onChangeValor, onChangeMeses}) => {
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

       <View style={styles.valorInputContainer}>
          <Text style={styles.currencySymbol}>R$:</Text>
          <TextInput
            style={styles.valorInpt}
            placeholder="0,00"
            placeholderTextColor={COLORS.expense}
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


          
            <View style={styles.inputContainerMeses}>
             
              <Picker
                selectedValue={meses}
                onValueChange={(itemValue) => setMeses(itemValue)}
                 style={[
      styles.picker,
      Platform.OS === "web" && { 
        appearance: "none", // remove estilo padrão
        borderRadius: 12,
        backgroundColor: "#F9F9F9",
        borderWidth: 1,
        borderColor: "#ccc",
        padding: 8,
      }
    ]}
                 
                dropdownIconColor={COLORS.textLight}
              >
                <Picker.Item label="Selecione o prazo" value="" /> 
                {Array.from({ length: 411 }, (_, i) => i + 10).map((mes) => (
                  <Picker.Item key={mes} label={`${mes} meses`} value={mes.toString()} />
                ))}
              </Picker>
            </View>
      </View>
{Platform.OS === "web" ? 

    <>
      <View style={styles.quickValues}>
        {["1000", "10000", "50000", "100000"].map((v) => (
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


      <View style={styles.previewBox}>
        <Text style={styles.previewText}>Valor: {valor ? `R$ ${valor}` : "—"}</Text>
        <Text style={styles.previewText}>Prazo: {meses} meses</Text>
        {parcela && (
          <Text style={styles.previewHighlight}>Parcela sem juros: R$ {parcela}</Text>
        )}
      </View>
      <TouchableOpacity
        style={styles.clearButton}
        onPress={() => {
          setValor("");
          setMeses(0);
        }}
      >
          <Ionicons name="trash-outline" size={18} color="#fff" />
        <Text style={styles.clearButtonText}>Limpar</Text>
      </TouchableOpacity>
      </>
      :

       <><View style={styles.quickValues}>
        {["1000", "10000", "50000", "100000"].map((v) => (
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


      </>

      }
    </View>
  );
};

