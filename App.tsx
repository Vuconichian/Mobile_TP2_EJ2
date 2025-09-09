// App.tsx
import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Button, Alert } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import QRCodeDisplay from './components/QRCodeDisplay';
import BarcodeScannerView from './components/BarcodeScannerView';
import HistoryList from './components/HistoryList';
import { loadScannedHistory, saveScannedHistory } from './utils/storage';
import { parsePaymentData } from './utils/parser';

export default function App() {
  const [textToEncode, setTextToEncode] = useState<string>('https://expo.dev');
  const [scannedData, setScannedData] = useState<string | null>(null);
  const [scannedHistory, setScannedHistory] = useState<string[]>([]);
  const [isScanning, setIsScanning] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      const history = await loadScannedHistory();
      setScannedHistory(history);
    })();
  }, []);

  const handleBarCodeScanned = async (event: { type: string; data: string }) => {
    setIsScanning(false);
    setScannedData(event.data);
    const newHistory = await saveScannedHistory(event.data, scannedHistory);
    setScannedHistory(newHistory);
    Alert.alert('Código escaneado', `Datos: ${event.data}`);
  };

  const copyToClipboard = () => {
    if (scannedData) {
      Clipboard.setStringAsync(scannedData);
      Alert.alert('Copiado', 'El último valor escaneado ha sido copiado al portapapeles.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Generador de QR</Text>
      <TextInput
        style={styles.input}
        value={textToEncode}
        onChangeText={setTextToEncode}
        placeholder="Ingresa texto para codificar"
      />
      <QRCodeDisplay textToEncode={textToEncode} />

      <Text style={styles.header}>Escáner de QR</Text>
      {!isScanning && (
        <Button title="Escanear QR" onPress={() => setIsScanning(true)} color="#841584" />
      )}

      {isScanning && (
        <BarcodeScannerView
          onBarCodeScanned={handleBarCodeScanned}
          onCancel={() => setIsScanning(false)}
        />
      )}

      {scannedData && (
        <View style={styles.scannedDataContainer}>
          <Text style={styles.scannedHeader}>Último Código Escaneado:</Text>
          <Text style={styles.scannedText}>{scannedData}</Text>
          <Text style={styles.parsedDataText}>{parsePaymentData(scannedData)}</Text>
          <Button title="Copiar al portapapeles" onPress={copyToClipboard} color="#008080" />
        </View>
      )}

      <HistoryList history={scannedHistory} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    padding: 20,
    paddingTop: 40,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#333',
  },
  input: {
    height: 40,
    width: '90%',
    borderColor: 'gray',
    borderWidth: 1,
    paddingLeft: 8,
    borderRadius: 5,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  scannedDataContainer: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e9f5e9',
    borderRadius: 10,
    width: '90%',
    alignItems: 'center',
  },
  scannedHeader: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  scannedText: {
    fontSize: 16,
    color: '#555',
    textAlign: 'center',
  },
  parsedDataText: {
    marginTop: 10,
    fontSize: 15,
    fontStyle: 'italic',
    color: '#006400',
    textAlign: 'center',
    marginBottom: 10,
  },
});
