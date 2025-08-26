import { useEffect, useRef, useState } from "react";
import {
  View,
  FlatList,
  Text,
  TouchableOpacity,
  Image,
  RefreshControl,
} from "react-native";
import { styles } from "../../../src/styles/historico.styles.js";
import { useRouter } from "expo-router";
import CardSimulacao from "../../../src/components/CardSimulacao.jsx";
import CompareSimulacoesCard from "../../../src/components/CardCompareSimulacoes.jsx";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../../src/styles/COLORS.js";
import { useSimulacoes } from "../../../src/hooks/useSimulacoes.js";

export default function ScreenHistoricoSimulacoes() {
  const scrollRef = useRef(null);
  const [simulacoes, setSimulacoes] = useState([]);
  const [comparar, setComparar] = useState({ sim1: null, sim2: null });
  const [viewModes, setViewModes] = useState({});
  const [selectingSide, setSelectingSide] = useState(null);
  const router = useRouter();
  const { isLoading, loadData, deleteSimulacao } = useSimulacoes();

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
    <FlatList
      ref={scrollRef}
      data={simulacoes}
      keyExtractor={(item) => String(item.id)}
      numColumns={2}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingBottom: 40,
        paddingHorizontal: 10,
      }}
      ListHeaderComponent={
        <>
          <View style={styles.content}>
            <View style={styles.header}>
              <View style={styles.headerLeft}>
                <Image
                  source={require("../../../assets/images/icon.png")}
                  style={styles.headerLogo}
                  resizeMode="contain"
                />
              </View>
              <View style={styles.headerCenter}>
                <View style={styles.welcomeContainer}>
                  <Text
                    style={styles.welcomeText}
                    numberOfLines={3}
                    ellipsizeMode="tail"
                  >
                    Welcome, User Name
                  </Text>
                  <Text
                    style={styles.usernameText}
                    numberOfLines={3}
                    ellipsizeMode="tail"
                  >
                    user.email@provider.com
                  </Text>
                </View>

                <TouchableOpacity
                  style={[styles.addButton]}
                  onPress={() => router.push("ProdutosDisponiveis")}
                >
                  <Text style={styles.addButtonText}>
                    + Simular Empréstimo
                  </Text>
                </TouchableOpacity>
              </View>

              <View style={styles.headerRight}>
                <TouchableOpacity
                  style={styles.logoutButton}
                  onPress={() => {
                    setShowModalLogout(true);
                  }}
                >
                  <Ionicons
                    name="log-out-outline"
                    size={22}
                    color={COLORS.text}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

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
    />
  );
}
