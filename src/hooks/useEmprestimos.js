import { useCallback, useState } from "react";
import { Alert } from "react-native";

const API_URL = "http://172.29.192.1:5001";

export const useEmprestimos = () => {
  const [emprestimos, setEmprestimos] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchEmprestimos = useCallback(async () => {
    try {
      const USERID='USER-ID'
      const response = await fetch(`${API_URL}/produtos?userId=${USERID}`);
      const data = await response.json();
      setEmprestimos(data);
    } catch (error) {
      console.error("Erro ao buscar transações:", error);
    }
  }, []);



  const loadData = useCallback(async () => {

    setIsLoading(true);
    try {
      await Promise.all([fetchEmprestimos()]);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchEmprestimos]);

  const deleteEmprestimo = async (id) => {
    try {
      const response = await fetch(`${API_URL}/produtos/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Falha ao excluir transação");

      await loadData();
      Alert.alert("Sucesso", "Transação excluída com sucesso");
    } catch (error) {
      console.error("Erro ao excluir transação:", error);
      Alert.alert("Erro", error.message);
    }
  };

  return { emprestimos, isLoading, loadData, deleteEmprestimo };
};
