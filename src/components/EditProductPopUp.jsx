import React, { useEffect, useState } from 'react';
import {
  Modal,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { doc, getFirestore, setDoc } from 'firebase/firestore';
import { app } from '../../firebaseConfig';
import { COLORS } from '../styles/COLORS';

export default function EditProductPopup({ product, onClose, onSave }) {
    const db = getFirestore(app)
  const [editedProduct, setEditedProduct] = useState(product);
  // const [variacoes, setVariacoes] = useState(product?.variacoes || []);
  // useEffect(() => {
  //   if (editedProduct?.variacoes) {
  //     setVariacoes(editedProduct.variacoes);
  //   }
  // }, [editedProduct]);
  const [variacoes, setVariacoes] = useState(product.variacao || []);

  

// Estado inicial
// const [variacoes, setVariacoes] = useState(
//   product.variacao
//     ? Object.entries(product.variacao).map(([key, value]) => ({ key, value }))
//     : []
// );


const addVariacao = () => {
  setVariacoes([...variacoes, { key: '', value: '' }]);
};

// Função para atualizar uma variação
const handleVariacaoChange = (index, field, text) => {
  setVariacoes(prev => {
    const updated = [...prev];
    updated[index][field] = text;
    return updated;
  });
};

// Função para remover uma variação
const removeVariacao = (index) => {
  setVariacoes(prev => prev.filter((_, i) => i !== index));
};

  
  // const addVariacao = () => {
  //   setVariacoes([...variacoes, { key: '', value: '' }]);
  // };
  
  
  const handleChange = (key, value) => {
    setEditedProduct(prev => ({ ...prev, [key]: value }));
  };

  // const handleVariacaoChange = (index, field, text) => {
  //   setVariacoes(prev => {
  //     const updated = [...prev];
  //     updated[index] = {
  //       ...updated[index],
  //       [field]: text
  //     };
  //     return updated;
  //   });
  // };
  
  
  // const removeVariacao = (index) => {
  //   setVariacoes(variacoes.filter((_, i) => i !== index));
  // };
  



const saveProductToFirebase = async (productId, updatedProduct) => {
  try {
    const docRef = doc(db, 'UserPost', productId);
    await setDoc(docRef, updatedProduct, { merge: true });
    console.log('Produto salvo com sucesso!');
  } catch (error) {
    console.error('Erro ao salvar produto:', error);
  }
};



  const pickImage = async (field) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      quality: 0.7,
    });


    if (!result.canceled) {
        const base64 = result.assets[0].base64;
        setEditedProduct(prev => ({
          ...prev,
          [field]: base64, 
        }));
      }
    
  };

  
function normalizarVariacoes(variacao) {
  if (Array.isArray(variacao)) {
    return variacao; // já está no formato correto
  }

  // se for objeto com chaves dinâmicas
  return Object.entries(variacao).map(([key, value]) => ({
    key,
    value
  }));
}


  const handleSave = async () => {
    // const variacaoObj = {};
    // variacoes.forEach(({ key, value }) => {
    //   if (key) variacaoObj[key] = value;
    // });
  
    const updatedProduct = {
      ...editedProduct,
      variacao: variacoes,
    };
  
    
  
    await saveProductToFirebase(editedProduct.id, updatedProduct); 
    onSave(updatedProduct);
  };
  

  return (
    <Modal visible={true} animationType="slide" transparent={true}>
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          <Text style={styles.title}>Editar Produto</Text>

          <ScrollView style={styles.scroll}>
            {/* Campos de texto */}
            <Text style={styles.label}>Título</Text>
            <TextInput style={styles.input} value={editedProduct.title} onChangeText={text => handleChange('title', text)} />

            {/* Campos de texto */}
            <Text style={styles.label}>Descrição</Text>
            <TextInput style={styles.input} value={editedProduct.desc} onChangeText={text => handleChange('desc', text)} />

            <Text style={styles.label}>Endereço</Text>
            <TextInput style={styles.input} value={editedProduct.address} onChangeText={text => handleChange('address', text)} />

            <Text style={styles.label}>Código Pix</Text>
            <TextInput style={styles.input} value={editedProduct.codigoCobrancaPix} onChangeText={text => handleChange('codigoCobrancaPix', text)} />

            <Text style={styles.label}>Preço</Text>
            <TextInput style={styles.input} value={editedProduct.price} onChangeText={text => handleChange('price', text)} keyboardType="numeric" />

            
            <Text style={styles.label}>Imagem 1</Text>
            {editedProduct.imageBase64 ? (
            <Image
                source={{ uri: `data:image/jpeg;base64,${editedProduct.imageBase64}` }}
                style={{ width: '100%', height: 150, borderRadius: 8 }}
                resizeMode="contain"
            />
            ) : (
            <Text style={{ fontStyle: 'italic', color: '#888' }}>Nenhuma imagem selecionada</Text>
            )}
            <TouchableOpacity onPress={() => pickImage('imageBase64')} style={styles.addButton}>
            <Text style={styles.buttonText}>Trocar Imagem 1</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Imagem 2</Text>
            {editedProduct.imageBase642 ? (
            <Image
                source={{ uri: `data:image/jpeg;base64,${editedProduct.imageBase642}` }}
                style={{ width: '100%', height: 150, borderRadius: 8 }}
                resizeMode="contain"
            />
            ) : (
            <Text style={{ fontStyle: 'italic', color: '#888' }}>Nenhuma imagem selecionada</Text>
            )}
            <TouchableOpacity onPress={() => pickImage('imageBase642')} style={styles.addButton}>
            <Text style={styles.buttonText}>Trocar Imagem 2</Text>
            </TouchableOpacity>

            <Text style={styles.label}>Imagem Pix</Text>
            {editedProduct.imageBase64QrCodePix ? (
            <Image
                source={{ uri: `data:image/jpeg;base64,${editedProduct.imageBase64QrCodePix}` }}
                style={{ width: '100%', height: 150, borderRadius: 8 }}
                resizeMode="contain"
            />
            ) : (
            <Text style={{ fontStyle: 'italic', color: '#888' }}>Nenhuma imagem selecionada</Text>
            )}
            <TouchableOpacity onPress={() => pickImage('imageBase64QrCodePix')} style={styles.addButton}>
            <Text style={styles.buttonText}>Trocar Imagem Pix</Text>
            </TouchableOpacity>

            {/* Variações */}
            {variacoes.map((item, index) => (
  <View key={index} style={styles.row}>
    <View style={[styles.viewHalf, styles.row]} >
    <TextInput
      style={styles.inputHalf1}
      placeholder="Variação"
      value={item.key}
      onChangeText={text => handleVariacaoChange(index, 'key', text)}
    />
    <TextInput
      style={styles.inputHalf2}
      placeholder="Quantidade"
      value={item.value}
      onChangeText={text => handleVariacaoChange(index, 'value', text)}
    />
    <TouchableOpacity onPress={() => removeVariacao(index)}>
<Ionicons name="trash-bin" size={24} color={COLORS.primary} />    
</TouchableOpacity>
    </View>
  </View>
))}




            <TouchableOpacity onPress={addVariacao} style={styles.addButton}>
              <Text style={styles.buttonText}>+ Adicionar Variação</Text>
            </TouchableOpacity>
          </ScrollView>

          {/* Botões finais */}
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.buttonText}>Salvar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.buttonText}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: '#000000aa',
    justifyContent: 'center',
    padding: 20,
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    maxHeight: '90%',
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  scroll: {
    marginBottom: 20,
  },
  label: {
    fontWeight: '600',
    marginBottom: 4,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  viewHalf:
  {
flex: 1,
justifyContent: "center",
alignItems: "center"
  },
  inputHalf1: {
    flex:0.4,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginRight: 8,
  },

  inputHalf2: {
    flex: 0.1,
    width: 40,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginRight: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  addButton: {
    backgroundColor: '#2196F3',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    marginBottom: 8
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  saveButton: {
    backgroundColor: '#4CAF50',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
  },
  cancelButton: {
    backgroundColor: '#f44336',
    padding: 12,
    borderRadius: 8,
    flex: 1,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
