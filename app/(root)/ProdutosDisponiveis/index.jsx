import { useFocusEffect, useRouter } from "expo-router";
import { FlatList, RefreshControl, View, Text, Platform } from "react-native";
import { useCallback, useEffect, useState } from "react";

import { useEmprestimos } from "../../../src/hooks/useEmprestimos";
import PageLoader from "../../../src/components/PageLoader.jsx";
import HeaderBar from "../../../src/components/HeaderBar"; 
import { CardDadosDeSimulacao } from "../../../src/components/CardDadosDeSimulacao.jsx";
import  {CardProduto}  from "../../../src/components/CardProduto.jsx";
import SemEmprestimos from "../../../src/components/SemEmprestimos.jsx";
import { COLORS } from "../../../src/styles/COLORS.js";
import { showMessage } from "react-native-flash-message";
import { useWindowDimensions } from "react-native";
import showToast from "../../../src/utils/util.js";
import { styles } from "../../../src/styles/home.styles";
import { ConfirmDialog } from "../../../src/components/ConfirmDialog.jsx";
import { API_ENDPOINTS } from "../../../src/utils/CONSTANTS";

export default function ProdutosDisponiveis() {
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 570;

  const { emprestimos, isLoading, loadData, deleteEmprestimo } = useEmprestimos();
  
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [showModalLogout, setShowModalLogout] = useState(false);
  const [valorSimulacao, setValorSimulacao] = useState(1)
  const [mesesSimulacao, setMesesSimulacao] = useState()


  const handleDelete = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  const handleSimular = (item) =>{
    if(mesesSimulacao > item.prazo){
      showToast("O seu prazo de pgameeto é maior do que o permitido pelo produto", "danger")
      return 
    }
    if(valorSimulacao < 500){
      showToast("Insira um valor de pelo menos 500 reais para simular", "danger")
      return 
    }
    if(!mesesSimulacao || mesesSimulacao == ""){
         showToast("Selecione a quantidade de meses para pagamento", "danger")
      return 
    }
      const dadosProduto = item
      const dadosCliente = {
        valorSimulacao: valorSimulacao,
        mesesSimulacao: mesesSimulacao
      }
      const jurosAnual = dadosProduto.juros / 100;
      const jurosMensal = Math.pow(1 + jurosAnual, 1 / 12) - 1;

      
    const resultadoPRICE = simularPRICE(jurosMensal, dadosCliente);
    const resultadoSAC = simularSAC(jurosMensal, dadosCliente);

    
    const resultadoSimulacao = {
      dadosProduto,
      dadosCliente,
      jurosMensal: parseFloat((jurosMensal * 100).toFixed(4)),
      simulacaoPRICE: resultadoPRICE,
      simulacaoSAC: resultadoSAC
    };

    salvarNoBanco(resultadoSimulacao)

  }
  
const salvarNoBanco = async (resultado) => {
  try {
    const API_URL = Platform.OS === "web" ? API_ENDPOINTS.WEB : API_ENDPOINTS.MOBILE;
    const response = await fetch(`${API_URL}/simulacoes`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        user_id: "USER-ID",
        produto: resultado.dadosProduto,
        cliente: resultado.dadosCliente,
        jurosMensal: resultado.jurosMensal,
        simulacaoPRICE: resultado.simulacaoPRICE,
        simulacaoSAC: resultado.simulacaoSAC,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || "Falha ao salvar simulação");
    }

    const simulacaoCriada = await response.json(); 

    showToast("Simulação salva com sucesso");

    router.push({
      pathname: "/(root)/ProdutosDisponiveis/ScreenDetalhesSimulacao",
      params: { id: simulacaoCriada.id },
    });

  } catch (error) {
    showMessage("Erro", error.message || "Falha ao salvar simulação", "danger");
    console.error("Erro ao salvar simulação:", error);
  }
};

  const simularPRICE = (jurosMensal, dadosCliente) => {
    const { valorSimulacao, mesesSimulacao } = dadosCliente;
    const parcelaMensal = valorSimulacao * (jurosMensal / (1 - Math.pow(1 + jurosMensal, -mesesSimulacao)));
    const valorTotalCJurosPRICE = parcelaMensal * mesesSimulacao;
  
    let saldoDevedor = valorSimulacao;
    const memoriaCalculo = [];
  
    for (let mes = 1; mes <= mesesSimulacao; mes++) {
      const jurosMes = saldoDevedor * jurosMensal;
      const amortizacao = parcelaMensal - jurosMes;
      saldoDevedor -= amortizacao;
  
      memoriaCalculo.push({
        mes,
        parcela: parcelaMensal.toFixed(2),
        juros: jurosMes.toFixed(2),
        amortizacao: amortizacao.toFixed(2),
        saldoDevedor: saldoDevedor.toFixed(2)
      });
    }
  
    return {
      valorTotalComJuros: valorTotalCJurosPRICE.toFixed(2),
      parcelaMensal: parcelaMensal.toFixed(2),
      memoriaCalculo
    };
  };
  
  const simularSAC = (jurosMensal, dadosCliente) => {
    const { valorSimulacao, mesesSimulacao } = dadosCliente;
    const amortizacaoConstante = valorSimulacao / mesesSimulacao;
  
    let saldoDevedor = valorSimulacao;
    const memoriaCalculo = [];
    let valorTotalCJurosSAC = 0;
  
    for (let mes = 1; mes <= mesesSimulacao; mes++) {
      const jurosMes = saldoDevedor * jurosMensal;
      const parcelaMes = amortizacaoConstante + jurosMes;
      saldoDevedor -= amortizacaoConstante;
      valorTotalCJurosSAC += parcelaMes;
  
      memoriaCalculo.push({
        mes,
        parcela: parcelaMes.toFixed(2),
        juros: jurosMes.toFixed(2),
        amortizacao: amortizacaoConstante.toFixed(2),
        saldoDevedor: saldoDevedor.toFixed(2)
      });
    }
  
    return {
      valorTotalComJuros: valorTotalCJurosSAC.toFixed(2),
      memoriaCalculo
    };
  };
  

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  useEffect(() => {
    loadData();
  }, [loadData]);
  
useFocusEffect(
  useCallback(() => {
    loadData();
  }, [loadData])
);

  
  if (isLoading && !refreshing) return <PageLoader />;

  
  return (
    <View style={{ flex: 1 }}>
      <HeaderBar
        onLogout={() => setShowModalLogout(true)}
        onAction={() => router.push("ProdutosDisponiveis/CadastrarProduto")}
        actionLabel="+ Cadastrar Empréstimo"
      />
      <FlatList
        data={emprestimos}
        numColumns={Platform.OS === "web" ? 2 : 1}
        contentContainerStyle={{
          paddingHorizontal: Platform.OS === "web" ? 30 : 10,
          paddingBottom: 20,
          flexGrow: 1,
        }}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CardProduto
            prazoCliente={mesesSimulacao}
            item={item}
            onDelete={handleDelete}
            onSimular={handleSimular}
          />
        )}
        ListEmptyComponent={<SemEmprestimos />}
        ListHeaderComponent={
          <>
            <CardDadosDeSimulacao
              onChangeValor={setValorSimulacao}
              onChangeMeses={setMesesSimulacao}
            />
            <View style={styles.emprestimosHeaderContainer}>
              <Text style={styles.sectionTitle}>Seus produtos cadastrados:</Text>
            </View>
          </>
        }
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
      />
      {/* Dialog para excluir produto */}
      <ConfirmDialog
        open={showModal}
        onOpenChange={setShowModal}
        title="Excluir Produto"
        message="Tem certeza que deseja excluir este produto?"
        onConfirm={() => {
          deleteEmprestimo(selectedId);
          setShowModal(false);
        }}
        confirmLabel="Excluir"
        cancelLabel="Cancelar"
      />
      {/* Dialog para logout */}
      <ConfirmDialog
        open={showModalLogout}
        onOpenChange={setShowModalLogout}
        title="Logout"
        message="Deseja sair do sistema?"
        onConfirm={() => {
          setShowModalLogout(false);
          router.replace('/(auth)/sign-in');
        }}
        confirmLabel="Sair"
        cancelLabel="Cancelar"
      />
    </View>
  );
}
