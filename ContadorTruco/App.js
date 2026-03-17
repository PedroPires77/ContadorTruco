import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {

  const [nos, setNos] = useState(0);
  const [eles, setEles] = useState(0);

  function apostar(valorAtual, setFunc, pontos) {
    if (valorAtual + pontos <= 12) {
      setFunc(valorAtual + pontos);
    } else {
      setFunc(12);
    }
  }

  function aumentarNos() {
    if (nos < 12) {
      setNos(nos + 1);
    } else {
      setNos(0);
    }
  }

  function diminuirNos() {
    if (nos > 0) {
      setNos(nos - 1);
    }
  }

  function aumentarEles() {
    if (eles < 12) {
      setEles(eles + 1);
    } else {
      setEles(0);
    }
  }

  function diminuirEles() {
    if (eles > 0) {
      setEles(eles - 1);
    }
  }

  return (
    <View style={styles.container}>

      <Text style={styles.titulo}>MARCADOR</Text>

      <View style={styles.times}>

        <View style={styles.timeBox}>
          <Text style={styles.nome}>Nós</Text>
          <Text style={styles.numero}>{nos}</Text>

          <View style={styles.botoes}>
            <TouchableOpacity
              style={[styles.botao, { backgroundColor: 'green' }]}
              onPress={aumentarNos}
            >
              <Text style={styles.txt}>+</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.botao, { backgroundColor: 'darkred' }]}
              onPress={diminuirNos}
            >
              <Text style={styles.txt}>-</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.apostasColuna}>
            <TouchableOpacity style={[styles.botao, { backgroundColor: 'orange' }]} onPress={() => apostar(nos, setNos, 3)}>
              <Text style={styles.txt}>Tres</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.botao, { backgroundColor: 'orange' }]} onPress={() => apostar(nos, setNos, 6)}>
              <Text style={styles.txt}>Seis</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.botao, { backgroundColor: 'orange' }]} onPress={() => apostar(nos, setNos, 9)}>
              <Text style={styles.txt}>Nove</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.botao, { backgroundColor: 'orange' }]} onPress={() => apostar(nos, setNos, 12)}>
              <Text style={styles.txt}>Dozee</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.timeBox}>
          <Text style={styles.nome}>Eles</Text>
          <Text style={styles.numero}>{eles}</Text>

          <View style={styles.botoes}>
            <TouchableOpacity
              style={[styles.botao, { backgroundColor: 'green' }]}
              onPress={aumentarEles}
            >
              <Text style={styles.txt}>+</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.botao, { backgroundColor: 'darkred' }]}
              onPress={diminuirEles}
            >
              <Text style={styles.txt}>-</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.apostasColuna}>
            <TouchableOpacity style={[styles.botao, { backgroundColor: 'orange' }]} onPress={() => apostar(eles, setEles, 3)}>
              <Text style={styles.txt}>Tres</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.botao, { backgroundColor: 'orange' }]} onPress={() => apostar(eles, setEles, 6)}>
              <Text style={styles.txt}>Seis</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.botao, { backgroundColor: 'orange' }]} onPress={() => apostar(eles, setEles, 9)}>
              <Text style={styles.txt}>Nove</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.botao, { backgroundColor: 'orange' }]} onPress={() => apostar(eles, setEles, 12)}>
              <Text style={styles.txt}>Dozee</Text>
            </TouchableOpacity>
          </View>
        </View>

      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  titulo: {
    fontSize: 24,
    marginBottom: 20
  },
  times: {
    flexDirection: 'row',
    gap: 40
  },
  timeBox: {
    alignItems: 'center'
  },
  nome: {
    fontSize: 20,
    marginBottom: 10
  },
  numero: {
    fontSize: 60,
    marginBottom: 10
  },
  botoes: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 10
  },
  apostasColuna: {
    marginTop: 10,
    gap: 10
  },
  botao: {
    width: 60,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  txt: {
    color: '#fff',
    fontSize: 22
  }
});