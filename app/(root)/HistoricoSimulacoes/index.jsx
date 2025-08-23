import { useEffect, useState } from "react";
import { View, FlatList } from "react-native";
import { styles } from "../../../src/styles/historico.styles.js";
import { useRouter } from "expo-router";

import SimulacaoCard from "../../../src/components/SimulacaoCard.jsx";
import CompareSimulacoesCard from "../../../src/components/CompareSimulacoesCard.jsx";

export default function ScreenHistoricoSimulacoes() {
  const [simulacoes, setSimulacoes] = useState([]);
  const [comparar, setComparar] = useState({ sim1: null, sim2: null });
  const [viewModes, setViewModes] = useState({});
  const [selectingSide, setSelectingSide] = useState(null); // "left" | "right" | null
  const router = useRouter();

  useEffect(() => {
    const fetchSimulacoes = async () => {
      try {
        const response = await fetch("http://localhost:5001/simulacoes");
        const data = await response.json();
        setSimulacoes(data);
      } catch (err) {
        console.error("Erro ao buscar histórico:", err);
      }
    };
    fetchSimulacoes();
  }, []);

  const handleToggle = (id) => {
    setViewModes((prev) => ({
      ...prev,
      [id]: prev[id] === "SAC" ? "PRICE" : "SAC",
    }));
  };

  return (
    <View style={styles.container}>
      {/* Card de comparação controlado pela tela */}
      <CompareSimulacoesCard
        comparar={comparar}
        setComparar={setComparar}
        selectingSide={selectingSide}
        setSelectingSide={setSelectingSide}
      />

      {/* Lista de simulações */}
      <FlatList
        data={simulacoes}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <SimulacaoCard
            item={item}
            mode={viewModes[item.id] || "PRICE"}
            onToggle={() => handleToggle(item.id)}
            onPress={() => {
              if (selectingSide) {
                // Selecionando simulação para comparação
                setComparar((prev) => ({
                  ...prev,
                  [selectingSide === "left" ? "sim1" : "sim2"]: item,
                }));
                setSelectingSide(null); // Sai do modo seleção
              } else {
                // Caso contrário, abre detalhes
                router.push({
                  pathname: "/(root)/HistoricoSimulacoes/ScreenMinhaSimulacao",
                  params: { id: item.id },
                });
              }
            }}
          />
        )}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}
