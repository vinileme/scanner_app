import { View, Text, StyleSheet } from 'react-native';
import { AppHeader } from '@/components/AppHeader';

export default function AjustesScreen() {
  return (
    <View style={styles.container}>
      <AppHeader title="Ajustes" />
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>Ajustes</Text>
        <Text style={styles.hint}>Configurações do app.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  placeholder: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  placeholderText: { fontSize: 22, fontWeight: '700', color: '#0f172a', marginBottom: 8 },
  hint: { fontSize: 14, color: '#64748b' },
});
