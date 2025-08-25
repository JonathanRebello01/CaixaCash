import { useEffect, useRef, useState } from "react";
import { View, FlatList, Text, TouchableOpacity, Image } from "react-native";
import { styles } from "../../../src/styles/historico.styles.js";
import { useRouter } from "expo-router";

import SimulacaoCard from "../../../src/components/SimulacaoCard.jsx";
import CompareSimulacoesCard from "../../../src/components/CompareSimulacoesCard.jsx";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../../src/styles/COLORS.js";
import { ScrollView } from "react-native";
import { useSimulacoes } from "../../../src/hooks/useSimulacoes.js";

export default function ScreenHistoricoSimulacoes() {
  const scrollRef = useRef(null);
  const [simulacoes, setSimulacoes] = useState([]);
  const [comparar, setComparar] = useState({ sim1: null, sim2: null });
  const [viewModes, setViewModes] = useState({});
  const [selectingSide, setSelectingSide] = useState(null); // "left" | "right" | null
  const router = useRouter();
  const {  isLoading, loadData, deleteSimulacao } = useSimulacoes();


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
  }, [isLoading]);

  const handleToggle = (id) => {
    setViewModes((prev) => ({
      ...prev,
      [id]: prev[id] === "SAC" ? "PRICE" : "SAC",
    }));
  };

  return (
    <ScrollView ref={scrollRef}  showsVerticalScrollIndicator={false} style={styles.container}>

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
              style={[styles.addButton]}
              onPress={() => router.push("ProdutosDisponiveis")}
            >
              <Text style={styles.addButtonText}> + Simular Empréstimo</Text>
            </TouchableOpacity>
          </View>




          {/* RIGHT */}
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.logoutButton} onPress={() => {setShowModalLogout(true)}}>
                <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
            </TouchableOpacity>

          </View>
        </View>
        </View>
      
      {/* Card de comparação controlado pela tela */}
      <CompareSimulacoesCard
        comparar={comparar}
        setComparar={setComparar}
        selectingSide={selectingSide}
        setSelectingSide={setSelectingSide}
      />

    <View style={styles.emprestimosHeaderContainer}>
          <Text style={styles.sectionTitle}>Histórico de simulações realizadas:</Text>
        </View>

      {/* Lista de simulações */}
      <FlatList
        data={simulacoes}
        style={{}}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => String(item.id)}
        numColumns={2}
        renderItem={({ item }) => (
          <SimulacaoCard
            item={item}
            mode={viewModes[item.id] || "PRICE"}
            onToggle={() => handleToggle(item.id)}
            
            onDelete={deleteSimulacao}

            onPress={() => {
              if (selectingSide) {
                // Selecionando simulação para comparação
                setComparar((prev) => ({
                  ...prev,
                  [selectingSide === "left" ? "sim1" : "sim2"]: item,
                }));
                
                scrollRef.current?.scrollTo({ y: 0, animated: true });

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
    </ScrollView>
  );
}
