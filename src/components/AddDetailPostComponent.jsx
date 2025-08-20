import { ScrollView, Text, View, StyleSheet, TextInput, TouchableOpacity, Image, ActivityIndicator, KeyboardAvoidingView, Button, Alert, useWindowDimensions, Dimensions } from 'react-native'
import { COLORS } from '../styles/COLORS';
import { app } from '../../firebaseConfig';
import { doc, getDoc, getFirestore, setDoc, updateDoc, collection } from "firebase/firestore"
import { useState, useEffect, useRef, useLayoutEffect  } from 'react';
import * as ImagePicker from 'expo-image-picker';
import "../../global.css"
import { addDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import * as ImageManipulator from 'expo-image-manipulator';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router'
import FlashMessage, { showMessage } from 'react-native-flash-message'
import { useRoute } from '@react-navigation/native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { SafeAreaView } from 'react-native-safe-area-context';


export default function AddDetailPostCOmponent ({params, navigation}) {
  const [image2, setImage2] = useState(null)
  const [loading, setLoading] = useState(false);
  const db = getFirestore(app);
  const user=getAuth().currentUser
  const bd = getFirestore(app)
  const [items, setItems] = useState([{ key: '', value: '' }]);
  const router = useRouter()
  const screenWidth = Dimensions.get("window").width;
  const imageWidth = screenWidth ; // imagem menor que a tela
  const imageHeight = imageWidth * 9 / 16
  

  const { postData } = useRoute().params;
  const [recivedPostData, setRecivedPostData] = useState()


  useEffect(() => {
    console.log('params:', params);

    if (!postData) {
      navigation.navigate('AddPostScreen');
    }else{
      setRecivedPostData(postData)
    }
  }, [])
 
  function showToast(message, type = 'success') {
    showMessage({
      message,
      type, // 'success', 'danger', 'info'
      duration: 3000,
      position: 'bottom',
    })
  }

const pickImage = async () => {

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    quality: 1,
  });

  if (!result.canceled) {
    const newImage = await comprimirImagem(result.assets[0].uri)
    setImage2(prev => (newImage));

    setRecivedPostData(prev => ({
      ...prev,
      imageBase642: newImage
    }));

  }
};

const handleItemChange = (index, field, text) => {
  const newItems = [...items];
  newItems[index][field] = text;
  setItems(newItems);
};

const addItem = () => {
  setItems([...items, { key: '', value: '' }]);
};

const removeItem = (index) => {
  const newItems = items.filter((_, i) => i !== index);
  setItems(newItems);
};


  
 
  const onSubmit = async (recivedPostData) => {
 
    const postComItens = {
      ...recivedPostData,
      variacao: items,
    };

    try {
      setLoading(true)

      if(!postComItens.title || !postComItens.price){
        showToast("Adicione pelo menos  Título e preço ao seu produto", "danger")
        setLoading(false)
        return
      }
      await salvarNoFirestore(postComItens);
      showToast("Item Postado com sucesso")
      console.log('Dados salvos:', postComItens);

      
    } catch (error) {
      
      console.error("Erro ao enviar post:", error?.message || error);
      alert(`Erro ao enviar post: ${error?.message || error}`);

      setLoading(false)
    }
  };

  async function comprimirImagem (uri) {
    let qualidade = 1.0;
    let imagemComprimida = null;
  
    while (qualidade > 0) {
      const resultado = await ImageManipulator.manipulateAsync(
        uri,
        [],
        { compress: qualidade, format: ImageManipulator.SaveFormat.JPEG, base64: true }
      );
  
      const tamanhoEmBytes = (resultado.base64.length * 3) / 4;
  
      if (tamanhoEmBytes <= 1024 * 1024) {
        imagemComprimida = resultado.base64;
        break;
      }
  
      qualidade -= 0.1; // Reduz a qualidade gradualmente
    }
  

    if (imagemComprimida?.startsWith("data:image")) {
      return imagemComprimida.split(",")[1];
    }
  
    return imagemComprimida
  
  };

  const salvarNoFirestore = async (recivedPostData) => {
    try {
      const dataParaSalvar = {
        ...recivedPostData,
        createdAt: new Date(),
        userId: user?.uid,
      };
  
      const docRef = await addDoc(collection(db, "UserPost"), dataParaSalvar);
  
      await updateDoc(doc(db, "UserPost", docRef.id), {
        id: docRef.id,
      });
  
      setLoading(false);

      setRecivedPostData(null);
      setItems([{ key: '', value: '' }]);
      setImage2(null);
      router.replace('/(root)/HomeScreen')

  
    } catch (error) {
      console.log("Erro ao salvar no Firestore:", error);
      alert(`Erro ao enviar post: ${error?.message || error}`);
      setLoading(false);
    }
  };
  



    

   
return (
  <SafeAreaView style={{ flex: 1, padding: 5 }}>
  <KeyboardAwareScrollView
    style={styles.scrollView}
    contentContainerStyle={{ flexGrow: 1 }}
    enableOnAndroid
    extraHeight={100}
  >
    <View style={{ flex: 1 }}>
      {/* Conteúdo do topo */}
      <Text style={modern.sectionTitle}>Novo Registro</Text>

      {/* Botão de imagem */}
      <TouchableOpacity onPress={pickImage} style={modern.iconButton}>
        <Text style={modern.iconButtonText}>Adicionar Foto</Text>
      </TouchableOpacity>

      {/* Imagens */}
      <View style={styles.imageContainer}>
        {recivedPostData?.imageBase64 && (
          <Image source={{ uri: `data:image/png;base64,${recivedPostData.imageBase64}` }} style={styles.image} />
        )}
        {image2 && (
          <Image source={{ uri: `data:image/png;base64,${image2}` }} style={styles.image} />
        )}
      </View>

      {/* Lista de variações */}
      <Text style={modern.sectionTitle}>Itens</Text>
      <ScrollView style={{  height: 300 }}>
        
        {items.map((item, index) => (
          <View key={index} style={styles.row}>
            <View style={[styles.viewHalf, styles.row]} >
            <TextInput
              placeholder="Tipo de item"
              value={item.key}
              onChangeText={(text) => handleItemChange(index, 'key', text)}
              style={[styles.textInput, styles.inputHalf1]}
            />
            <TextInput
              placeholder="Quantidade"
              value={item.value}
              onChangeText={(text) => handleItemChange(index, 'value', text)}
              style={[styles.textInput, styles.inputHalf2]}
              keyboardType="numeric"
            />
            <TouchableOpacity onPress={() => removeItem(index)}>
              <Ionicons name="trash-bin" size={24} color={COLORS.primary} />
            </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>

    
    </View>
  </KeyboardAwareScrollView>

  {/* Botões fixos na parte inferior */}
  <View style={{ padding: 20 }}>

  {/* Botão de adicionar item */}
      <TouchableOpacity onPress={addItem} style={[styles.addButton, { backgroundColor: COLORS.primary }]}>
        <Text style={styles.buttonText}>+ Adicionar Item</Text>
      </TouchableOpacity>

    <TouchableOpacity
      onPress={() => onSubmit(recivedPostData)}
      style={[
        styles.addButton,
        { backgroundColor: loading ? COLORS.shadow : COLORS.primary },
      ]}
      disabled={loading}
    >
      {loading ? <ActivityIndicator size="large" color={COLORS.primary} /> : null}
      <Text style={styles.buttonText}>Enviar</Text>
    </TouchableOpacity>
  </View>

  {/* Toast */}
  <FlashMessage position="bottom" />
</SafeAreaView>

);
}

const styles = StyleSheet.create({
container: {
  flex: 1,
  backgroundColor: COLORS.background,
  padding: 20,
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
  borderRadius: 8,
  padding: 10,
  marginRight: 8,
},

inputHalf2: {
  flex: 0.1,
  width: 40,
  borderWidth: 1,
  borderRadius: 8,
  padding: 10,
  marginRight: 8,
},
row: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 10,
  marginBottom: 10,
},
scrollview:{
  flex: 1,
},

scrollView: {
  flex: 1,
  backgroundColor: COLORS.background,
},

contentContainer: {
  padding: 20,
  flexGrow: 1,
},

textInput: {
  flex: 1,
  borderWidth: 1,
  borderColor: COLORS.primary,
  borderRadius: 10,
  padding: 10,
  paddingHorizontal: 17,
  fontSize: 17,
  textAlignVertical: 'top',
  backgroundColor: '#fff',
},
addButton: {
  paddingHorizontal: 16,
  paddingVertical: 10,
  borderRadius: 24,
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 4,
  elevation: 3,
  width: '100%',
  marginTop: 20,
},
buttonText: {
  color: COLORS.white,
  fontSize: 18,
  fontWeight: '600',
  textAlign: 'center',
},
removeButton: {
  backgroundColor: '#ff4d4d',
  paddingHorizontal: 10,
  paddingVertical: 6,
  borderRadius: 8,
},
removeButtonText: {
  color: '#fff',
  fontSize: 16,
  fontWeight: 'bold',
},
imageContainer: {
  flexDirection: 'row',
  marginVertical: 10,
  gap: 10,
},
image: {
  width: 135,
  height: 100,
  borderRadius: 10,
},
});



const modern = StyleSheet.create({
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: COLORS.textDark,
        alignSelf: 'flex-start',
        marginBottom: 12,
        marginTop: 8, // mais espaço entre seções
      },
      
      paymentGroup: {
        width: '100%',
        marginBottom: 24,
      },
      
      paymentLabel: {
        fontSize: 14,
        color: '#666',
        marginBottom: 8,
      },
      
      qrContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
      },
      avatarContainer: {
        position: 'relative',
        alignItems: 'center',
        justifyContent: 'center',
      },
      
      avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
      },
      
      editIconContainer: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        padding: 4,
      },
      
      
      qrImage: {
        width: 120,
        height: 120,
        resizeMode: 'contain',
      },
      
      qrPlaceholder: {
        width: 120,
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#e0e0e0',
        borderRadius: 8,
      },
      
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
      alignItems: 'center',
    },
    avatarContainer: {
      marginBottom: 24,
      alignItems: 'center',
    },
    avatar: {
      width: 100,
      height: 100,
      borderRadius: 50,
    },
    avatarPlaceholder: {
      width: 100,
      height: 100,
      borderRadius: 50,
      backgroundColor: '#e0e0e0',
      justifyContent: 'center',
      alignItems: 'center',
    },
    avatarText: {
      fontSize: 12,
      color: COLORS.primary,
      marginTop: 4,
    },
    form: {
      width: '100%',
    },
    inputGroup: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: '#fff',
      borderRadius: 8,
      paddingHorizontal: 12,
      paddingVertical: 10,
      marginBottom: 16,
      shadowColor: '#000',
      shadowOpacity: 0.05,
      shadowRadius: 4,
      elevation: 2,
    },
    icon: {
      marginRight: 8,
    },
    input: {
      flex: 1,
      fontSize: 16,
      color: '#333',
      borderWidth: 0,
      outlineStyle: 'none',
    },
    submitButton: {
      backgroundColor: COLORS.primary,
      paddingVertical: 14,
      borderRadius: 8,
      alignItems: 'center',
      marginTop: 4,
      shadowColor: '#000',
      shadowOpacity: 0.1,
      shadowRadius: 6,
      elevation: 3,
    },
    submitText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
    },
    footer: {
      alignItems: 'center',
    },
    footerText: {
      fontSize: 14,
      color: '#666',
    },
    footerLink: {
      fontSize: 14,
      color: COLORS.primary,
      fontWeight: 'bold',
      marginTop: 4,
    },
    iconButton: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
        marginTop: 10,
        borderWidth: 1,
        borderColor: COLORS.primary,
        borderRadius: 10,
        marginHorizontal: 8,
        backgroundColor: '#fff',
        width: 140,
      },
      iconButtonText: {
        
        fontSize: 12,
        color: COLORS.primary,
        textAlign: 'center',
      },
      
  });
  
