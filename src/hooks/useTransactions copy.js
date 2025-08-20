import { useCallback, useState } from "react";
import { Alert } from "react-native";

const API_URL = "http://localhost:5001";

export const useTransactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    balance: 0,
    income: 0,
    expenses: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  const fetchTransactions = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/transactions?userId=`);
      const data = await response.json();
      setTransactions(data);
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
      await Promise.all([fetchTransactions(), fetchSummary()]);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
    } finally {
      setIsLoading(false);
    }
  }, [fetchTransactions, fetchSummary]);

  const deleteTransaction = async (id) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${id}`, {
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

  return { transactions, summary, isLoading, loadData, deleteTransaction };
};
