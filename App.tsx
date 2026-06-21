import React, { useEffect, useState } from 'react';
import { Button, Keyboard, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [visible, setVisible] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const events = [
      'keyboardWillShow', 'keyboardDidShow',
      'keyboardWillHide', 'keyboardDidHide',
      'keyboardWillChangeFrame', 'keyboardDidChangeFrame',
    ] as const;

    const subs = events.map(event =>
      Keyboard.addListener(event, (e) => {
        const now = new Date().toLocaleTimeString('it-IT', { hour12: false, fractionalSecondDigits: 3 });
        const line = `${now} ${event} h=${e?.endCoordinates?.height ?? '?'}`;
        console.log(line);
        setLogs(prev => [line, ...prev].slice(0, 20));
      })
    );

    return () => subs.forEach(s => s.remove());
  }, []);

  return (
    <View style={styles.container}>
      <Button title="Apri Modal" onPress={() => setVisible(true)} />

      <View style={styles.logBox}>
        {logs.map((l, i) => (
          <Text key={i} style={styles.log}>{l}</Text>
        ))}
        {logs.length === 0 && <Text style={styles.hint}>Nessun evento tastiera</Text>}
      </View>

      <Modal visible={visible} transparent animationType="none" onRequestClose={() => setVisible(false)}>
        <TouchableOpacity style={styles.backdrop} onPress={() => setVisible(false)} activeOpacity={1}>
          <View style={styles.card}>
            <Text style={styles.text}>Chiudi e guarda i log</Text>
            <Button title="Chiudi" onPress={() => setVisible(false)} />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 16 },
  backdrop: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  card: { backgroundColor: '#fff', padding: 24, borderRadius: 12, alignItems: 'center', gap: 16 },
  text: { fontSize: 16 },
  logBox: { marginTop: 24, width: '100%', padding: 12, backgroundColor: '#f0f0f0', borderRadius: 8 },
  log: { fontSize: 11, fontFamily: 'monospace', marginBottom: 2 },
  hint: { fontSize: 13, color: '#999', textAlign: 'center' },
});
