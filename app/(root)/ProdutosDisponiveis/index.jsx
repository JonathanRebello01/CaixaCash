import { useFocusEffect, useRouter } from "expo-router";
import { FlatList, Image, RefreshControl, TouchableOpacity, View, Text } from "react-native";
import { useCallback, useEffect, useState } from "react";

import { useEmprestimos } from "../../../src/hooks/useEmprestimos";
import PageLoader from "../../../src/components/PageLoader.jsx";
import { styles } from "../../../src/styles/home.styles.js";
import { Ionicons } from "@expo/vector-icons";
import { SimuleCard } from "../../../src/components/SimuleCard.jsx";
import { EmprestimoItem } from "../../../src/components/EmprestimoItem.jsx";
import SemEmprestimos from "../../../src/components/SemEmprestimos.jsx";
import { COLORS } from "../../../src/styles/COLORS.js";

import { ConfirmDialog } from "../../../src/components/ConfirmDialog.jsx";
import FlashMessage, { showMessage } from "react-native-flash-message";
import { ScrollView } from "react-native-web";
import { useWindowDimensions } from "react-native";




export default function ProdutosDisponiveis() {
  const { width } = useWindowDimensions();
  // const isSmallScreen = false;
  const isSmallScreen = width < 570;

  const { emprestimos, isLoading, loadData, deleteEmprestimo } = useEmprestimos();
  
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  
  const [showModal, setShowModal] = useState(false);
  const [showModalLogout, setShowModalLogout] = useState(false);
  const [selectedId, setSelectedId] = useState(null);
  const [valorSimulacao, setValorSimulacao] = useState(1)
  const [mesesSimulacao, setMesesSimulacao] = useState()



  function showToast(message, type = 'success') {
    showMessage({
      message,
      type, // 'success', 'danger', 'info'
      duration: 5000,
      position: 'bottom',
    })
  }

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
      jurosMensal: parseFloat((jurosMensal * 100).toFixed(4)), // em porcentagem
      simulacaoPRICE: resultadoPRICE,
      simulacaoSAC: resultadoSAC
    };

    salvarNoBanco(resultadoSimulacao)

  }

  

const salvarNoBanco = async (resultado) => {
  try {
    const response = await fetch(`http://localhost:5001/simulacoes`, {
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

    const simulacaoCriada = await response.json(); // <- pega a simulação com id

    showToast("Simulação salva com sucesso");

    // envia o id para a tela de detalhe
    router.push({
      pathname: "/(root)/ProdutosDisponiveis/ScreenMinhaSimulacao",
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
    <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
      <View style={styles.content}>
     
        {/* HEADER */}
        <View style={styles.header}>
          {/* LEFT */}
          <View style={styles.headerLeft}>
            <Image
              source={require("../../../assets/images/images/revenue-i4.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />
          </View>
          <View style={styles.headerCenter}>
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText} numberOfLines={3} ellipsizeMode="tail">
                Welcome, User Name
              </Text>
              <Text style={styles.usernameText} numberOfLines={3} ellipsizeMode="tail">
                user.email@provider.com
              </Text>
            </View>

            <TouchableOpacity
              style={[styles.addButton,  isSmallScreen && {
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
              }]}
              onPress={() => router.push("ProdutosDisponiveis/CadastrarProduto")}
            >
              <Text style={styles.addButtonText}> + Cadastrar Empréstimo</Text>
            </TouchableOpacity>
          </View>




          {/* RIGHT */}
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.logoutButton} onPress={() => {setShowModalLogout(true)}}>
                <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
            </TouchableOpacity>

          </View>
        </View>

        

        <SimuleCard onChangeValor={setValorSimulacao} onChangeMeses={setMesesSimulacao} />




        <View style={styles.emprestimosHeaderContainer}>
          <Text style={styles.sectionTitle}>Seus produtos cadastrados:</Text>
        </View>
      </View>


      <View style={styles.lista}>
        <FlatList
          style={styles.emprestimosList}
          data={emprestimos}
          numColumns={2}
          renderItem={({ item }) => <EmprestimoItem prazoCliente={mesesSimulacao} item={item} onDelete={handleDelete} onSimular={handleSimular} />}
          ListEmptyComponent={<SemEmprestimos />}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        />
      </View>
 
      <ConfirmDialog
        open={showModal}
        onOpenChange={setShowModal}
        title="Excluir transação"
        message="Tem certeza que deseja excluir esta transação?"
        onConfirm={() => {
          deleteEmprestimo(selectedId)
          setShowModal(false)
        }}
      />

      <ConfirmDialog
        open={showModalLogout}
        onOpenChange={setShowModalLogout}
        title="Deslogar"
        message="Tem certeza que sair?"
        onConfirm={() => {
          router.replace('/(auth)/sign-in') 
          setShowModalLogout(false)
        }}
      />

      <FlashMessage position="bottom" />

    </ScrollView>
  );
}
