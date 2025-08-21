// import { useRouter } from "expo-router";
// import { Alert, FlatList, Image, RefreshControl, TouchableOpacity, View, Text } from "react-native";
// import { useEffect, useState } from "react";

// import { useEmprestimos } from "../../../src/hooks/useEmprestimos copy.js";
// import PageLoader from "../../../src/components/PageLoader.jsx";
// import { styles } from "../../../src/styles/home.styles.js";
// import { Ionicons } from "@expo/vector-icons";
// import { CompareCard } from "../../../src/components/CompareCard.jsx";
// import { TransactionItem } from "../../../src/components/EmprestimoItem.jsx";
// // import NoTransactionsFound from "../../../src/components/SemEmprestimos.jsx";
// import { COLORS } from "../../../src/styles/COLORS.js";

// import { ConfirmDialog } from "../../../src/components/ConfirmDialog.jsx";

// // import { router } from "expo-router";


// export default function HistoricoSimulacoes() {
//   const router = useRouter();
//   const [refreshing, setRefreshing] = useState(false);
  
// const [showModal, setShowModal] = useState(false);
// const [selectedId, setSelectedId] = useState(null);

// const handleDelete = (id) => {
//   setSelectedId(id);
//   setShowModal(true);
// };

// const confirmDelete = () => {
//   deleteTransaction(selectedId);
//   setShowModal(false);
// };


//   const { transactions, summary, isLoading, loadData, deleteTransaction } = useEmprestimos(
    
//   );

//   const onRefresh = async () => {
//     setRefreshing(true);
//     await loadData();
//     setRefreshing(false);
//   };

//   useEffect(() => {
//     loadData();
//   }, [loadData]);

 


//   const handleSignOut = () => {
//     Alert.alert("Logout", "Are you sure you want to logout?", [
//       { text: "Cancel", style: "cancel" },
//       {
//         text: "Logout",
//         style: "destructive",
//         onPress: () => {
//           router.replace('/(auth)/sign-in') 
//         },
//       },
//     ]);
//   };
  
//   if (isLoading && !refreshing) return <PageLoader />;

//   return (
//     <View style={styles.container}>
//       <View style={styles.content}>
//         {/* HEADER */}
//         <View style={styles.header}>
//           {/* LEFT */}
//           <View style={styles.headerLeft}>
//             <Image
//               source={require("../../../assets/images/images/logo.png")}
//               style={styles.headerLogo}
//               resizeMode="contain"
//             />
//             <View style={styles.welcomeContainer}>
//               <Text style={styles.welcomeText}>Welcome, User Name</Text>
//               <Text style={styles.usernameText}>
//                 "user.email@provider.com"
//               </Text>
//             </View>
//           </View>
//           {/* RIGHT */}
//           <View style={styles.headerRight}>
//             <TouchableOpacity style={styles.addButton} onPress={() => router.push("/Transactions/create")}>
//               <Ionicons name="add" size={20} color="#FFF" />
//               <Text style={styles.addButtonText}>Add</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
//                 <Ionicons name="log-out-outline" size={22} color={COLORS.text} />
//             </TouchableOpacity>

//           </View>
//         </View>

//         <BalanceCard summary={summary} />

//         <View style={styles.transactionsHeaderContainer}>
//           <Text style={styles.sectionTitle}>Recent Transactions</Text>
//         </View>
//       </View>

//       {/* FlatList is a performant way to render long lists in React Native. */}
//       {/* it renders items lazily — only those on the screen. */}
      
//       <ConfirmDialog
//         open={showModal}
//         onOpenChange={setShowModal}
//         title="Excluir transação"
//         message="Tem certeza que deseja excluir esta transação?"
//         onConfirm={() => {
//           deleteTransaction(selectedId)
//           setShowModal(false)
//         }}
//       />

//       <FlatList
//         style={styles.transactionsList}
//         contentContainerStyle={styles.transactionsListContent}
//         data={transactions}
//         renderItem={({ item }) => <TransactionItem item={item} onDelete={handleDelete} />}
//         // ListEmptyComponent={<NoTransactionsFound />}
//         showsVerticalScrollIndicator={false}
//         refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
//       />
//     </View>
//   );
// }
