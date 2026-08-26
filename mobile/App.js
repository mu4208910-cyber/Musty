import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, Button, ActivityIndicator } from 'react-native';
import Constants from 'expo-constants';

export default function App() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const backend = Constants.manifest?.extra?.BACKEND_URL || process.env.BACKEND_URL || 'http://10.0.2.2:3000';

  const checkHealth = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${backend}/health`);
      const json = await res.json();
      setStatus(JSON.stringify(json));
    } catch (err) {
      setStatus(`error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Musty Mobile</Text>
      {loading ? <ActivityIndicator /> : <Text style={styles.status}>{status}</Text>}
      <Button title="Check Health" onPress={checkHealth} />
      <Text style={styles.note}>Backend: {backend}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 12 },
  status: { marginVertical: 12 },
  note: { marginTop: 20, color: '#666', fontSize: 12 }
});
