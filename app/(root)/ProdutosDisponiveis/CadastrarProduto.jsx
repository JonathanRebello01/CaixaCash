import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Ionicons } from "@expo/vector-icons";

import { COLORS } from "../../../src/styles/COLORS";
import { styles } from "../../../src/styles/create.styles";

import { Picker } from "@react-native-picker/picker";
import FlashMessage, { showMessage } from "react-native-flash-message";
import { CATEGORIES } from "../../../src/utils/CONSTANTS";


const CadastrarProduto = () => {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [juros, setJuros] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [prazo, setPrazo] = useState()


  function showToast(message, type = 'success') {
    showMessage({
      message,
      type, // 'success', 'danger', 'info'
      duration: 5000,
      position: 'bottom',
    })
  }
  
  const handleCreate = async () => {
  if (!title.trim()) return showToast("Defina um nome para o empréstimo", "danger");
  if (!juros || isNaN(parseFloat(juros)) || parseFloat(juros) <= 0) {
    showToast("Digite uma taxa de juros válida", "danger");
    return;
  }
  if (!prazo || prazo === "") {
    showToast("Selecione um prazo de pagamento", "danger");
    return;
  }

  setIsLoading(true);

  try {
    const response = await fetch(`http://localhost:5001/produtos`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: "USER-ID",
        title,
        juros: parseFloat(juros),
        category: selectedCategory,
        prazo: parseInt(prazo),
      }),
    });
    
    if (!response.ok) {
      const errorData = await response.json();
      console.log(errorData);
      throw new Error(errorData.error || "Falha ao criar produto");
    }

    showToast("Produto de empréstimo criado");
    router.back();
  } catch (error) {
    showMessage("Erro", error.message || "Falha ao criar produto", 'danger');
    console.error("Erro ao criar produto:", error);
  } finally {
    setIsLoading(false);
    setTitle("");
    setJuros("");
    setSelectedCategory("");
    setPrazo(""); 
  }
};

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Novo Empréstimo</Text>
        <TouchableOpacity
          style={[styles.saveButtonContainer, isLoading && styles.saveButtonDisabled]}
          onPress={handleCreate}
          disabled={isLoading}
        >
          <Text style={styles.saveButton}>{isLoading ? "Salvando..." : "Salvar"}</Text>
          {!isLoading && <Ionicons name="checkmark" size={18} color={COLORS.primary} />}
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
           
        <View style={styles.typeSelector}>


    <View style={styles.inputContainerName}>
          <Ionicons
            name="create-outline"
            size={22}
            color={COLORS.textLight}
            style={styles.inputIcon}
          />
          <TextInput
            style={styles.input}
            placeholder="Título do produto"
            placeholderTextColor={COLORS.textLight}
            value={title}
            onChangeText={setTitle}
          />
        </View>

           <View style={styles.mesesSelector}>
            <Text style={styles.textSelector}>
    Escolha o prazo máximo de pagamento que o produto aceita
            </Text>
          
            <View style={styles.inputContainerMeses}>
             
              <Picker
                selectedValue={prazo}
                onValueChange={(itemValue) => setPrazo(itemValue)}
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

         

        <View style={styles.jurosContainer}>
          <Text style={styles.currencySymbol}>%</Text>
          <TextInput
            style={styles.jurosInput}
            placeholder="0.00 (a.a)"
            placeholderTextColor={COLORS.textinLight}
            value={juros}
            onChangeText={(text) => {
              const numericText = text.replace(/[^0-9.]/g, '');
          
              const parts = numericText.split('.');
              if (parts.length > 2) return;
          
              setJuros(numericText);
            }}
                      keyboardType="numeric"
          />
        </View>



        <Text style={styles.sectionTitle}>
          <Ionicons name="pricetag-outline" size={16} color={COLORS.text} /> Categoria
        </Text>

        <View style={styles.categoryGrid}>
          {CATEGORIES.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={[
                styles.categoryButton,
                selectedCategory === category.id && styles.categoryButtonActive,
              ]}
              onPress={() => setSelectedCategory(category.id)}
            >
              <Ionicons
                name={category.icon}
                size={20}
                color={selectedCategory === category.id ? COLORS.white : COLORS.text}
                style={styles.categoryIcon}
              />
              <Text
                style={[
                  styles.categoryButtonText,
                  selectedCategory === category.id && styles.categoryButtonTextActive,
                ]}
              >
                {category.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      )}

      <FlashMessage position="bottom" />


    </View>
  );
};
export default CadastrarProduto;
