// components/HistoryList.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface HistoryListProps {
  history: string[];
}

const HistoryList: React.FC<HistoryListProps> = ({ history }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Historial de Escaneos</Text>
      {history.length > 0 ? (
        history.map((item, index) => (
          <Text key={index} style={styles.historyItem}>{item}</Text>
        ))
      ) : (
        <Text style={styles.noHistoryText}>No hay historial de escaneos.</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
    width: '90%',
    alignItems: 'center',
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#333',
  },
  historyItem: {
    fontSize: 14,
    color: '#666',
    marginVertical: 2,
    textAlign: 'center',
  },
  noHistoryText: {
    fontSize: 14,
    color: '#999',
    fontStyle: 'italic',
  },
});

export default HistoryList;