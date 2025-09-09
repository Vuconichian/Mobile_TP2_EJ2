// components/BarcodeScannerView.tsx
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button } from 'react-native';
import { Camera, CameraView } from 'expo-camera';
import {CameraType} from 'expo-camera/build/Camera.types';

interface BarcodeScannerViewProps {
  onBarCodeScanned: (event: { type: string; data: string }) => void;
  onCancel?: () => void;
}

const BarcodeScannerView: React.FC<BarcodeScannerViewProps> = ({ onBarCodeScanned, onCancel }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  if (hasPermission === null) return <Text>Solicitando permiso de cámara...</Text>;
  if (hasPermission === false) return <Text>No hay acceso a la cámara.</Text>;

  const handleScanned = (event: { type: string; data: string }) => {
    if (!scanned) {
      setScanned(true);
      onBarCodeScanned(event);
    }
  };

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    height: 320,
    overflow: 'hidden',
    borderRadius: 12,
    marginTop: 10,
  },
  overlay: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
});



  return (
  <View style={styles.container}>
    <CameraView
      style={StyleSheet.absoluteFillObject}
      onBarcodeScanned={scanned ? undefined : handleScanned}
    />

    <View style={styles.overlay}>
      <Button
        title="Cancelar"
        onPress={() => {
          setScanned(false);
          onCancel?.();
        }}
      />
    </View>
  </View>
);




};

export default BarcodeScannerView;