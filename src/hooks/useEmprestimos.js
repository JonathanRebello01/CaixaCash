import { useCallback, useState } from "react";
import { Alert } from "react-native";

const API_URL = "http://localhost:5001";

export const useEmprestimos = () => {
  const [emprestimos, setEmprestimos] = useState([]);
  const [summary, setSummary] = useState({
    balance: 0,
    income: 0,
    expenses: 0,
  });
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

  const fetchSummary = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/summary?userId=`);
      const data = await response.json();
      if (data.length > 0) {
        setSummary(data[0]); // json-server retorna array
      }
    } catch (error) {
      console.error("Erro ao buscar resumo:", error);
    }
  }, []);

  const loadData = useCallback(async () => {

    setIsLoading(true);
    try {
      await Promise.all([fetchEmprestimos(), fetchSummary()]);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchEmprestimos, fetchSummary]);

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

  return { emprestimos, summary, isLoading, loadData, deleteEmprestimo };
};
