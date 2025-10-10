import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, Text, View } from 'react-native';
import { TextInput } from 'react-native/types_generated/index';


export default function App() {
  return (
    <View style={styles.maincontainer}>
     <View style={styles.inputContainer}>
    
    <Text style={styles.maincontainer}>Peso en Kilogramos de la persona:</Text> 
    <TextInput style={styles.inputStyle}
    keyboardType='numeric'/>
    <Text style={styles.maincontainer}>Estatura en metros de la persona</Text>
    <TextInput style={styles.inputStyle}
    keyboardType='numeric'/>

    </View> 
    <Button title="Calcular"/>
    <Button title=""/>

    <View style={styles.resultContainer}>
      <Text>El indice de masa corporal de la persona es </Text>
      <Text style={styles.textResultStyle}>24.1234</Text>
      <Text>El Estado Nutricional de la persona es </Text>
      <Text>Peso Normal</Text>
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
borderBlockColor:'lightgray',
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
    j
  },

  textResultStyle:{
    fontSize: 24,
    fontWeight: 'bold',
    textAlign:'center',
    marginVertical: 8,
  },

});
