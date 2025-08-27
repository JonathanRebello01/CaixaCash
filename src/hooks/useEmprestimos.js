import { useCallback, useState } from "react";
import { Alert, Platform } from "react-native";
import { API_ENDPOINTS } from "../utils/CONSTANTS";

const API_URL = Platform.OS === "web" ? API_ENDPOINTS.WEB : API_ENDPOINTS.MOBILE;

export const useEmprestimos = () => {
  const [emprestimos, setEmprestimos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const USERID = "USER-ID";

  const fetchEmprestimos = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/produtos?user_id=${USERID}`);
      const data = await response.json();
      setEmprestimos(data);
    } catch (error) {
      console.error("Erro ao buscar empréstimos:", error);
    }
  }, []);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    try {
      await fetchEmprestimos();
    } catch (error) {
      console.error("Erro ao carregar empréstimos:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchEmprestimos]);

  const deleteEmprestimo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/produtos/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Falha ao excluir produto");

      await loadData();
      Alert.alert("Sucesso", "Produto excluído com sucesso");
    } catch (error) {
      console.error("Erro ao excluir produto:", error);
      Alert.alert("Erro", error.message);
    }
  };

  return { emprestimos, isLoading, loadData, deleteEmprestimo };
};
