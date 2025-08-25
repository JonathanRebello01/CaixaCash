
import React from 'react'
import { Text, TouchableOpacity, View, Image } from 'react-native'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import { useRouter } from 'expo-router'
import { styles } from '../../src/styles/auth.styles'

export default function Page() {
  const router = useRouter()


  const onInviteSignIn=()=>{
        router.replace('/(root)/ProdutosDisponiveis')
  }



  return (
    <KeyboardAwareScrollView showsHorizontalScrollIndicator={false} style={{flex:1}} contentContainerStyle={{flexGrow: 1}} enableOnAndroid={true} enableAutomaticScroll={true} extraHeight={100}>
      <View style={styles.container}>

        <View style={styles.containerUp} >
          <Image source={require("../../assets/images/logo.png")} resizeMethod='contain' style={styles.illustration} />
        </View>

        <Text style={styles.textOi}>Olá!!</Text>

        <TouchableOpacity onPress={onInviteSignIn} style={styles.button}>
          <Text style={styles.buttonText}>Entrar para simular empréstimo</Text>
        </TouchableOpacity>

      </View>      
    </KeyboardAwareScrollView>
  )
}

