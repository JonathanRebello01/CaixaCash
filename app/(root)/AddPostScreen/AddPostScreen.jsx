import { ScrollView, StyleSheet } from 'react-native'
import "../../../global.css"
import { useFocusEffect, useNavigation } from 'expo-router';
import AddNewPostComponent from '../../../src/components/AddNewPostComponent';
import { COLORS } from '../../../src/styles/COLORS';
import { useRoute } from '@react-navigation/native';

export default function AddPostScreen () {
  const {params}=useRoute()
  const navigation =  useNavigation();


    return (
        <AddNewPostComponent params={params} navigation={navigation} /> 
    )

  }
