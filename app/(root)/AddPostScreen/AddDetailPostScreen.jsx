import ".././../../global.css"
import { useNavigation } from 'expo-router';
import { useRoute } from '@react-navigation/native';
import { COLORS } from '../../../src/styles/COLORS';
import AddDetailPostCOmponent from '../../../src/components/AddDetailPostComponent';

import React, { useState } from 'react';
import { View, Text, TextInput, Button, Image, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import * as ImagePicker from 'expo-image-picker';


export default function AddDetailPostScreen ({postData}) {
  const {params}=useRoute()
  const navigation =  useNavigation();
  


    return (
      <ScrollView showsHorizontalScrollIndicator={false} style={styles.container} >

          <AddDetailPostCOmponent params={params} navigation={navigation} postData={postData} /> 
    
      </ScrollView>
    )

}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: COLORS.background,
    
  }
})

