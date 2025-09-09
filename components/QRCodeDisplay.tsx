import React from 'react';
import { View, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';

interface QRCodeDisplayProps {
  textToEncode: string;
}

const QRCodeDisplay: React.FC<QRCodeDisplayProps> = ({ textToEncode }) => {
  return (
    <View style={styles.container}>
      {textToEncode.length > 0 && (
        <View style={styles.qrContainer}>
          <QRCode
            value={textToEncode}
            size={200}
            color="black"
            backgroundColor="white"
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    marginBottom: 20,
  },
  qrContainer: {
    padding: 10,
    backgroundColor: 'white',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});

export default QRCodeDisplay;