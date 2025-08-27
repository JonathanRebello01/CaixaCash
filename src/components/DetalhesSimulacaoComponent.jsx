import { useEffect, useState } from "react";
import { View, Text, FlatList, Switch, ActivityIndicator, TouchableOpacity, Platform } from "react-native";
import { styles } from "../styles/simulacao.styles.js";
import { COLORS } from "../styles/COLORS.js";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { API_ENDPOINTS } from "../utils/CONSTANTS";

export default function DetalhesSimulacaoComponent({ id }) {
    const router = useRouter();
  
  const [simulacao, setSimulacao] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [usePrice, setUsePrice] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchSimulacao = async () => {
      try {
        const API_URL = Platform.OS === "web" ? API_ENDPOINTS.WEB : API_ENDPOINTS.MOBILE;
        const response = await fetch(`${API_URL}/simulacoes/${id}`);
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

  const itemsPerPage = 12;
  const totalPages = Math.ceil(dados.memoriaCalculo.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = dados.memoriaCalculo.slice(startIndex, endIndex);

  return (


<>
{simulacao.produto.category === "FINANCIAMENTO" || simulacao.produto.category === "FINANCIAMENTO_HAB" ? (

 <View style={styles.container}>
  <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Minha Simulação</Text>
        <View></View>
   
      </View>


<View style={styles.cardsRow}>
  <View style={styles.produtoCard}>
    <Text style={styles.cardTitle}>Título do produto</Text>
    <Text style={styles.produtoTitle}>{simulacao.produto.title}</Text>
    <View style={styles.produtoBottom}>
      <View style={styles.produtoColumn}>
        <Text style={styles.cardTitle}>Valor</Text>
        <Text style={styles.cardValueHighlight}>
          R$ {simulacao.cliente.valorSimulacao}
        </Text>
      </View>
      <View style={styles.produtoColumn}>
        <Text style={styles.cardTitle}>Prazo</Text>
        <Text style={styles.cardValue}>
          {simulacao.cliente.mesesSimulacao} meses
        </Text>
      </View>
    </View>
  </View>
 <TouchableOpacity
      style={styles.resumoCard}
      onPress={() => setUsePrice(!usePrice)}
    >
      <View
        style={[
          styles.resumoCardView,
          !(Platform.OS === "web") && { flexDirection: "column", gap: 12 }, // muda para linhas
        ]}
      >
        <View style={styles.resumoColumn}>
          <Text style={styles.cardTitle}>Total com juros</Text>
          <Text style={styles.cardValueHighlight}>
            R$ {dados.valorTotalComJuros}
          </Text>
      
        </View>

        <View style={styles.resumoColumnCenter}>
          <Ionicons size={36} name="swap-horizontal" />
        </View>

        <View style={styles.resumoColumn}>
          <Text style={styles.cardTitle}>Exibindo</Text>
          <Text style={styles.cardValueHighlight}>
            {usePrice ? "PRICE" : "SAC"}
          </Text>
        </View>
      </View>
    </TouchableOpacity>

</View>

  <Text style={styles.listTitle}>Memória de Cálculo</Text>
<View style={styles.tableRowHeader}>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Mês</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Parcela</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Juros</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Amortização</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Saldo Devedor</Text>
</View>

<FlatList
  data={currentData}
  keyExtractor={(item) => String(item.mes)}
  renderItem={({ item }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.mes}</Text>
      <Text style={[styles.tableCell, styles.cellHighlight]}>{item.parcela}</Text>
      <Text style={styles.tableCell}>{item.juros}</Text>
      <Text style={styles.tableCell}>{item.amortizacao}</Text>
      <Text style={styles.tableCell}>{item.saldoDevedor}</Text>
    </View>
  )}
/>
      <View style={styles.pagination}>
        <TouchableOpacity
          style={[styles.pageButton, page === 1 && styles.pageButtonDisabled]}
          disabled={page === 1}
          onPress={() => setPage(page - 1)}
        >
          <Text style={styles.pageButtonText}>Anterior</Text>
        </TouchableOpacity>

        <Text style={styles.pageInfo}>
          Página {page} de {totalPages}
        </Text>

        <TouchableOpacity
          style={[styles.pageButton, page === totalPages && styles.pageButtonDisabled]}
          disabled={page === totalPages}
          onPress={() => setPage(page + 1)}
        >
          <Text style={styles.pageButtonText}>Próxima</Text>
        </TouchableOpacity>
      </View>
    </View>
) :

(
 <View style={styles.container}>
  <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Minha Simulação</Text>
        <View></View>
   
      </View>

<View style={styles.cardsRow}>
  <View style={styles.produtoCard}>
    <Text style={styles.cardTitle}>Título do produto</Text>
    <Text style={styles.produtoTitle}>{simulacao.produto.title}</Text>

    <View style={styles.produtoBottom}>
      <View style={styles.produtoColumn}>
        <Text style={styles.cardTitle}>Valor</Text>
        <Text style={styles.cardValueHighlight}>
          R$ {simulacao.cliente.valorSimulacao}
        </Text>
      </View>
      <View style={styles.produtoColumn}>
        <Text style={styles.cardTitle}>Prazo</Text>
        <Text style={styles.cardValue}>
          {simulacao.cliente.mesesSimulacao} meses
        </Text>
      </View>
    </View>
  </View>
  <View style={styles.resumoCard}>
    <View style={styles.resumoColumn}>
      <Text style={styles.cardTitle}>Total com juros</Text>
      <Text style={styles.cardValueHighlight}>
        R$ {dados.valorTotalComJuros}
      </Text>
      {usePrice && (
        <>
          <Text style={styles.cardTitle}>Parcela mensal</Text>
          <Text style={styles.cardValueHighlight}>R$ {dados.parcelaMensal}</Text>
        </>
      )}
    </View>
  </View>

</View>
      <Text style={styles.listTitle}>Memória de Cálculo</Text>



<View style={styles.tableRowHeader}>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Mês</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Parcela</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Juros</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Amortização</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Saldo Devedor</Text>
</View>

<FlatList
  data={currentData}
  keyExtractor={(item) => String(item.mes)}
  renderItem={({ item }) => (
    <View style={styles.tableRow}>
      <Text style={styles.tableCell}>{item.mes}</Text>
      <Text style={[styles.tableCell, styles.cellHighlight]}>{item.parcela}</Text>
      <Text style={styles.tableCell}>{item.juros}</Text>
      <Text style={styles.tableCell}>{item.amortizacao}</Text>
      <Text style={styles.tableCell}>{item.saldoDevedor}</Text>
    </View>
  )}
/>

      <View style={styles.pagination}>
        <TouchableOpacity
          style={[styles.pageButton, page === 1 && styles.pageButtonDisabled]}
          disabled={page === 1}
          onPress={() => setPage(page - 1)}
        >
          <Text style={styles.pageButtonText}>Anterior</Text>
        </TouchableOpacity>

        <Text style={styles.pageInfo}>
          Página {page} de {totalPages}
        </Text>

        <TouchableOpacity
          style={[styles.pageButton, page === totalPages && styles.pageButtonDisabled]}
          disabled={page === totalPages}
          onPress={() => setPage(page + 1)}
        >
          <Text style={styles.pageButtonText}>Próxima</Text>
        </TouchableOpacity>
      </View>
    </View>
)

}
</>

   
  );
}
