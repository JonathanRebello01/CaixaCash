import { use, useCallback, useEffect, useRef, useState } from "react";
import {
  View,
  FlatList,
  Text,
  Platform,
  RefreshControl,
} from "react-native";
import HeaderBar from "../../../src/components/HeaderBar"; // importação do novo header
import CardSimulacao from "../../../src/components/CardSimulacao.jsx";
import CompareSimulacoesCard from "../../../src/components/CardCompareSimulacoes.jsx";
import { useFocusEffect, useRouter } from "expo-router";
import { COLORS } from "../../../src/styles/COLORS.js";
import { useSimulacoes } from "../../../src/hooks/useSimulacoes.js";
import { styles } from "../../../src/styles/historico.styles";
import { ConfirmDialog } from "../../../src/components/ConfirmDialog.jsx";

export default function ScreenHistoricoSimulacoes() {
  const scrollRef = useRef(null);
  const [comparar, setComparar] = useState({ sim1: null, sim2: null });
  const [viewModes, setViewModes] = useState({});
  const [selectingSide, setSelectingSide] = useState(null);
  const [showModalLogout, setShowModalLogout] = useState(false);
  const router = useRouter();
  const { simulacoes, isLoading, loadData, deleteSimulacao } = useSimulacoes();

  useEffect(() => {
    loadData();
  }, [loadData]);

useFocusEffect(
  useCallback(() => {
    loadData();
  }, [loadData])
);


  const handleToggle = (id) => {
    setViewModes((prev) => ({
      ...prev,
      [id]: prev[id] === "SAC" ? "PRICE" : "SAC",
    }));
  };

  return (
    <View style={{flex: 1}}>
       <HeaderBar
            onLogout={() => setShowModalLogout(true)}
            onAction={() => router.push("ProdutosDisponiveis")}
            actionLabel="+ Simular Empréstimo"
          />
    <FlatList
      ref={scrollRef}
      data={simulacoes}
      keyExtractor={(item) => String(item.id)}
      numColumns={Platform.OS === "web" ? 2 : 1}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 40,
        paddingHorizontal: 10,
      }}
      ListHeaderComponent={
        <>
         
          <CompareSimulacoesCard
            comparar={comparar}
            setComparar={setComparar}
            selectingSide={selectingSide}
            setSelectingSide={setSelectingSide}
          />
          <View style={styles.emprestimosHeaderContainer}>
            <Text style={styles.sectionTitle}>
              Histórico de simulações realizadas:
            </Text>
          </View>
        </>
      }
      renderItem={({ item }) => (
        <View style={{ flex: 1, margin: 5 }}>
          <CardSimulacao
            item={item}
            mode={viewModes[item.id] || "PRICE"}
            onToggle={() => handleToggle(item.id)}
            onDelete={deleteSimulacao}
            onPress={() => {
              if (selectingSide) {
                setComparar((prev) => ({
                  ...prev,
                  [selectingSide === "left" ? "sim1" : "sim2"]: item,
                }));

                scrollRef.current?.scrollToOffset({ offset: 0, animated: true });

                setSelectingSide(null);
              } else {
                router.push({
                  pathname:
                    "/(root)/HistoricoSimulacoes/ScreenDetalhesSimulacao",
                  params: { id: item.id },
                });
              }
            }}
          />
        </View>
      )}
      refreshControl={
        <RefreshControl refreshing={isLoading} onRefresh={loadData} />
      }
    />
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

