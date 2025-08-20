import { StyleSheet } from "react-native"
import { Stack,useNavigation } from "expo-router"
import { COLORS } from "../../../src/styles/COLORS"
import "../../../global.css"
import FlashMessage from "react-native-flash-message"


export default function AddPostScreenLayout(){
    return(
        <Stack>
         
         <Stack.Screen
         style={styles.container}
        options={{
            title: "AddPostScreen",
            headerShown: false,
          }}  
          name="AddPostScreen" 
          />

        <Stack.Screen
                 style={styles.container}

        name="AddDetailPostScreen"
            options={({
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor:COLORS.white,
          headerTitle:" Adicionar Detalhes do Produto"
        })}
      />
          <FlashMessage position="bottom" />


</Stack>
   


    )
}


const styles = StyleSheet.create({
  textHeader: {
    color: COLORS.white
  },
  container:{
    flex:1
  }
});
