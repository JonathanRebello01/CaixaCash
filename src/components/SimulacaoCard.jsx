import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles/cardSimulacao.styles.js";
import { COLORS } from "../styles/COLORS.js";
import { ConfirmDialog } from "./ConfirmDialog.jsx";
import { useState } from "react";



export default function SimulacaoCard({ item, mode, onToggle, onPress, onDelete }) {
  const dados = mode === "PRICE" ? item.simulacaoPRICE : item.simulacaoSAC;
  const isFinanciamento = item.produto.category === "FINANCIAMENTO" || item.produto.category === "FINANCIAMENTO_HAB";
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const handleDelete = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };


  const iconName = item.produto.category === "FINANCIAMENTO_HAB"
    ? "home-outline"
    : item.produto.category === "FINANCIAMENTO"
    ? "car-outline"
    : "cash-outline";

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>

    {/* Header */}
    <View style={styles.cardHeader}>
      
      <View style={styles.iconContainer}>
        <Ionicons name={iconName} size={24} color={COLORS.primary} />
      </View>
      <Text style={styles.cardTitle}>{item.produto.title}</Text>
  
      {isFinanciamento && (
        <TouchableOpacity style={styles.modeButton} onPress={onToggle}>
          <Text style={styles.modeButtonText}>Exibeindo: {mode}</Text>
        </TouchableOpacity>
      )}
  <TouchableOpacity style={styles.deleteButton} onPress={() => handleDelete(item.id)}>
    <Ionicons name="close" size={24} color={COLORS.expense} />
  </TouchableOpacity>
    </View>
  
    {/* Quadrantes */}
    <View style={styles.quadrantContainer}>
      <View style={styles.quadrant}>
        <Text style={styles.label}>Valor solicitado</Text>
        <Text style={styles.value}>R$ {parseFloat(item.cliente.valorSimulacao).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</Text>
      </View>
  
      <View style={styles.quadrant}>
        <Text style={styles.label}>Prazo</Text>
        <Text style={styles.value}>{item.cliente.mesesSimulacao} meses</Text>
      </View>
  
      <View style={styles.quadrant}>
        <Text style={styles.label}>Total com juros</Text>
        <Text style={styles.total}>R$ {parseFloat(dados.valorTotalComJuros).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</Text>
      </View>
  
      {mode === "PRICE" && (
        <View style={styles.quadrant}>
          <Text style={styles.label}>Parcela mensal</Text>
          <Text style={styles.parcela}>R$ {parseFloat(dados.parcelaMensal).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}</Text>
        </View>
      )}
    </View>
     <ConfirmDialog
            open={showModal}
            onOpenChange={setShowModal}
            title="Excluir Simulação"
            message="Tem certeza que deseja excluir esta simulação?"
            onConfirm={() => {
              onDelete(selectedId)
              setShowModal(false)
            }}
          />
  </TouchableOpacity>
  
  
  );
}
