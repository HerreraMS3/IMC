import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Button, StyleSheet, Text, View, TextInput } from 'react-native';


export default function App() {

  const [pesoAsText, setPesoAsText]= useState('');
  const [estaturaAsText, setestaturaAsText]= useState('');
  const [imcAsText, setImcAsText] = useState('')
  const [estadoNutricional, setEstadoNutricional] = useState('');

  function onCalcularButtonTapped() {
  const peso = Number(pesoAsText);
  const estatura = Number(estaturaAsText);
  const imc = IndiceDeMasaCorporal(peso, estatura)
  setImcAsText(imc.toFixed(4));
  setEstadoNutricional(determinarEstadoNutrcional);

  }

  
  function onLimpiarButtonTapped(){
    setPesoAsText('');
    setestaturaAsText('');
    setImcAsText('');
    setEstadoNutricional('');
  }



  function IndiceDeMasaCorporal(peso, estatura) {
    return peso / (estatura * estatura);
  }



  function determinarEstadoNutrcional(imc){
    if (imc < 18.5) {
      return "peso bajo👌";
    }
    if (imc < 25.0) {
      return "Peso normal 😎";

    }
      if (imc < 30.0) {
      return "Sobrepeso 😰";

    }
      if (imc < 40.0) {
      return "Obesidad 😭";
    }
      return "Obesidad extrema 🚑";
  }



  return (
    <View style={styles.maincontainer}>
     <View style={styles.inputContainer}>
    
    <Text style={styles.textStyle}>Peso en Kilogramos de la persona:</Text> 
    <TextInput style={styles.inputStyle}
    keyboardType='numeric'
    onChangeText={setPesoAsText}
    value={pesoAsText}/>
    <Text style={styles.textStyle}>Estatura en metros de la persona</Text>
    <TextInput style={styles.inputStyle}
    keyboardType='numeric'
     onChangeText={setestaturaAsText}
     value={estaturaAsText}/>
    </View> 

    <View style={styles.commandContainer}>
    <Button title="Calcular"
    onPress={onCalcularButtonTapped}/>
    <Button title="Limpiar"
    onPress={onLimpiarButtonTapped}/>
    </View>
   

    <View style={styles.resultContainer}>
      <Text>El indice de masa corporal de la persona es </Text>

      <Text style={styles.textResultStyle}>{imcAsText}</Text>

      <Text>El Estado Nutricional de la persona es </Text>

      <Text style={styles.textResultStyle}>{estadoNutricional}</Text>
    </View>

    <View></View>
    <StatusBar style="auto" />
    </View>
  );



}
const styles = StyleSheet.create({
  maincontainer: {
    flex: 1,
    marginHorizontal: 24,
    marginVertical:36,
    backgroundColor: '#fff',
  },

  inputContainer: {
    borderColor:'lightgray',
    borderWidth: 2,
    padding: 16,
  },

  textStyle: {
    fontSize: 16,
  },
  
  inputStyle:{
fontSize: 16,
borderWidth: 1,
borderColor: 'lightgray',
marginVertical: 8,
    },


  commandContainer:{
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginVertical: 32,

  },

  resultContainer:{
    borderColor:'lightgray',
    borderWidth: 1,
    padding: 16,
    borderRadius:10,
  },

  textResultStyle:{
    fontSize: 24,
    fontWeight: 'bold',
    textAlign:'center',
    marginVertical: 8,
  },

});
