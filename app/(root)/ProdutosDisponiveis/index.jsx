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
import FlashMessage from "react-native-flash-message";
import { ScrollView } from "react-native-web";



export default function ProdutosDisponiveis() {
  const { emprestimos, summary, isLoading, loadData, deleteEmprestimo } = useEmprestimos();
  
  const router = useRouter();
  const [refreshing, setRefreshing] = useState(false);
  
  const [showModal, setShowModal] = useState(false);
  const [showModalLogout, setShowModalLogout] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const handleDelete = (id) => {
    setSelectedId(id);
    setShowModal(true);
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
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>Welcome, User Name</Text>
              <Text style={styles.usernameText}>
                user.email@provider.com
              </Text>
            </View>
          </View>
          {/* RIGHT */}
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.addButton} onPress={() => router.push("ProdutosDisponiveis/CadastrarProduto")}>
              <Ionicons name="add" size={20} color="#FFF" />
              <Text style={styles.addButtonText}>Cadastrar Empréstimo</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.logoutButton} onPress={() => {setShowModalLogout(true)}}>
                <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
            </TouchableOpacity>

          </View>
        </View>

        

        <SimuleCard summary={summary} />




        <View style={styles.emprestimosHeaderContainer}>
          <Text style={styles.sectionTitle}>Seus produtos cadastrados:</Text>
        </View>
      </View>


      <View style={styles.lista}>
        <FlatList
          style={styles.emprestimosList}
          data={emprestimos}
          numColumns={2}
          renderItem={({ item }) => <EmprestimoItem item={item} onDelete={handleDelete} />}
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
