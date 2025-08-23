import { useEffect, useState } from "react";
import { View, Text, FlatList, Switch, ActivityIndicator } from "react-native";
import { styles } from "../../src/styles/simulacao.styles.js";
import { COLORS } from "../../src/styles/COLORS.js";

export default function ScreenMinhaSimulacao({id}) {
  const [simulacao, setSimulacao] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [usePrice, setUsePrice] = useState(true);

  useEffect(() => {
    const fetchSimulacao = async () => {
      try {
        const response = await fetch(`http://localhost:5001/simulacoes/${id}`);
        const data = await response.json();
        setSimulacao(data);
      } catch (err) {
        console.error("Erro ao buscar simulação:", err);
      } finally {
        setIsLoading(false);
      }
    };
    if (id) fetchSimulacao();
  }, [id]);

  if (isLoading || !simulacao) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
        <Text style={styles.loadingText}>Carregando simulação...</Text>
      </View>
    );
  }

  const dados = usePrice ? simulacao.simulacaoPRICE : simulacao.simulacaoSAC;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Minha Simulação</Text>
      </View>

      {/* Card do produto */}
      <View style={styles.produtoCard}>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Produto</Text>
          <Text style={styles.value}>{simulacao.produto.title}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Valor</Text>
          <Text style={styles.value}>R$ {simulacao.cliente.valorSimulacao}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.label}>Prazo</Text>
          <Text style={styles.value}>{simulacao.cliente.mesesSimulacao} meses</Text>
        </View>
      </View>

      {/* Toggle SAC/PRICE */}
      <View style={styles.switchRow}>
        <Text style={styles.label}>SAC</Text>
        <Switch value={usePrice} onValueChange={setUsePrice} />
        <Text style={styles.label}>PRICE</Text>
      </View>

      {/* Resumo */}
      <View style={styles.resumoCard}>
        <Text style={styles.resumoText}>
          Total com juros:{" "}
          <Text style={styles.resumoHighlight}>R$ {dados.valorTotalComJuros}</Text>
        </Text>
        {usePrice && (
          <Text style={styles.resumoText}>
            Parcela mensal:{" "}
            <Text style={styles.resumoHighlight}>R$ {dados.parcelaMensal}</Text>
          </Text>
        )}
      </View>

      {/* Lista de cálculos */}
      <Text style={styles.listTitle}>Memória de Cálculo</Text>
      <FlatList
        data={dados.memoriaCalculo}
        keyExtractor={(item) => String(item.mes)}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.cell}>Mês {item.mes}</Text>
            <Text style={[styles.cell, styles.cellHighlight]}>{item.parcela}</Text>
            <Text style={styles.cell}>Juros: {item.juros}</Text>
            <Text style={styles.cell}>Amort: {item.amortizacao}</Text>
            <Text style={styles.cell}>Saldo: {item.saldoDevedor}</Text>
          </View>
        )}
      />
    </View>
  );
}
