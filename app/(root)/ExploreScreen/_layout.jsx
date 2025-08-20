import { Text, StyleSheet } from "react-native"
import { Stack } from "expo-router"
import { COLORS } from "../../../src/styles/COLORS"
import "../../../global.css"

export default function ExploreStackLayout(){
    return(
        <Stack>
            <Stack.Screen
        options={{
            title: "ExploreScreen",
            headerShown: false,
          }}  
          name="ExploreScreen" 
          />

      <Stack.Screen
        name="ProductDetailScreen"
        options={({
          headerStyle: {
            backgroundColor: COLORS.primary,
          },
          headerTintColor:COLORS.white,
          headerTitle:"Detalhes"
        })}
      />
    </Stack>


    )
}


const styles = StyleSheet.create({
  textHeader: {
    color: COLORS.white
  },
});
