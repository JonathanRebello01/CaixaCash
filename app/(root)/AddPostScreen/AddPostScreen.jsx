import { ScrollView, StyleSheet } from 'react-native'
import "../../../global.css"
import { useFocusEffect, useNavigation } from 'expo-router';
import AddNewPostComponent from '../../../components/AddNewPostComponent';
import { COLORS } from '../../util/COLORS';
import { useRoute } from '@react-navigation/native';

export default function AddPostScreen () {
  const {params}=useRoute()
  const navigation =  useNavigation();


    return (
        <AddNewPostComponent params={params} navigation={navigation} /> 
    )

  }
