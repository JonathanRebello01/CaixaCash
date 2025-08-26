import { useCallback, useState } from "react";
import { Alert } from "react-native";

const API_URL = "http://172.29.192.1:5001";

export const useSimulacoes = () => {
  const [simulacoes, setSimulacoes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const USERID = "USER-ID";

  const fetchSimulacoes = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/simulacoes?userId=${USERID}`);
      const data = await response.json();
      setSimulacoes(data);
    } catch (error) {
      console.error("Erro ao buscar simulações:", error);
    }
  }, []);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      await fetchSimulacoes();
    } catch (error) {
      console.error("Erro ao carregar simulações:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchSimulacoes]);

  const deleteSimulacao = async (id) => {
    try {
      const response = await fetch(`${API_URL}/simulacoes/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Falha ao excluir simulação");

      await loadData();
      Alert.alert("Sucesso", "Simulação excluída com sucesso");
    } catch (error) {
      console.error("Erro ao excluir simulação:", error);
      Alert.alert("Erro", error.message);
    }
  };

  return { simulacoes, isLoading, loadData, deleteSimulacao };
};
