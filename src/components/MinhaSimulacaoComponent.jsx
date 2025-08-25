import { useEffect, useState } from "react";
import { View, Text, FlatList, Switch, ActivityIndicator, TouchableOpacity } from "react-native";
import { styles } from "../styles/simulacao.styles.js";
import { COLORS } from "../styles/COLORS.js";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function ScreenMinhaSimulacaoComponent({ id }) {
    const router = useRouter();
  
  const [simulacao, setSimulacao] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [usePrice, setUsePrice] = useState(true);
  const [page, setPage] = useState(1);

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
{/* Título da página */}
<View style={styles.header}>
  <Text style={styles.pageTitle}>Minha Simulação</Text>
</View>

{/* Cards lado a lado */}
<View style={styles.cardsRow}>
  {/* Card do produto */}
  <View style={styles.produtoCard}>
    {/* Topo - título do produto */}
    <Text style={styles.cardTitle}>Título do produto</Text>
    <Text style={styles.produtoTitle}>{simulacao.produto.title}</Text>

    {/* Rodapé - valor e prazo */}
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
<TouchableOpacity style={styles.resumoCard}
  onPress={() => setUsePrice(!usePrice)}
>
  {/* Card de resumo */}
  <View style={styles.resumoCardView}>
    {/* Coluna 1 - valores */}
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

    {/* Coluna 2 - ícone de troca */}
    <View style={styles.resumoColumnCenter}>
      <Ionicons size={36} name="swap-horizontal" />
    </View>

    {/* Coluna 3 - tipo atual */}
    <View style={styles.resumoColumn}>
      <Text style={styles.cardTitle}>Exibindo</Text>
      <Text style={styles.cardValueHighlight}>
        {usePrice ? "PRICE" : "SAC"}
      </Text>
    </View>
  </View>
    </TouchableOpacity>

</View>




      {/* Título */}
      <Text style={styles.listTitle}>Memória de Cálculo</Text>



     {/* Cabeçalho da tabela */}
<View style={styles.tableRowHeader}>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Mês</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Parcela</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Juros</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Amortização</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Saldo Devedor</Text>
</View>

{/* Lista paginada */}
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

      {/* Paginação */}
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

{/* Cards lado a lado */}
<View style={styles.cardsRow}>
  {/* Card do produto */}
  <View style={styles.produtoCard}>
    {/* Topo - título do produto */}
    <Text style={styles.cardTitle}>Título do produto</Text>
    <Text style={styles.produtoTitle}>{simulacao.produto.title}</Text>

    {/* Rodapé - valor e prazo */}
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

  {/* Card de resumo */}
  <View style={styles.resumoCard}>
    {/* Coluna 1 - valores */}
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




      {/* Título */}
      <Text style={styles.listTitle}>Memória de Cálculo</Text>



     {/* Cabeçalho da tabela */}
<View style={styles.tableRowHeader}>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Mês</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Parcela</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Juros</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Amortização</Text>
  <Text style={[styles.tableCell, styles.tableHeaderCell]}>Saldo Devedor</Text>
</View>

{/* Lista paginada */}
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

      {/* Paginação */}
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
