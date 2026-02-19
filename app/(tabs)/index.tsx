import { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Platform, ActivityIndicator, Alert } from 'react-native';
import { Link, useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import * as DocumentPicker from 'expo-document-picker';
import { AppHeader } from '@/components/AppHeader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const RECENT_ITEMS = [
  { id: '1', title: 'Contrato Aluguel.pdf', size: '2.4 MB', date: 'Hoje, 10:42', icon: 'file-text', iconBg: '#f1f5f9' },
  { id: '2', title: 'Fatura Energia - Out', size: '1.1 MB', date: 'Ontem', icon: 'file-text', iconBg: '#dbeafe' },
  { id: '3', title: 'RG Frente e Verso', size: '4.8 MB', date: '22 Out', icon: 'image', iconBg: '#f3e8ff' },
];

export default function DashboardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [isPicking, setIsPicking] = useState(false);

  const handleImportFile = async () => {
    try {
      setIsPicking(true);
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
        multiple: false,
      });
      if (!result.canceled && result.assets[0]) {
        const { uri, name } = result.assets[0];
        router.push({
          pathname: '/document-details',
          params: { uri, title: name || 'Documento importado' },
        });
      }
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível selecionar o arquivo. Tente novamente.');
    } finally {
      setIsPicking(false);
    }
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Meus Documentos" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 100 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Quick Actions */}
        <View style={styles.heroRow}>
          <TouchableOpacity
            style={styles.heroCardPrimary}
            activeOpacity={0.9}
            onPress={() => router.push('/scanner')}
          >
            <View style={styles.heroIconWrap}>
              <FontAwesome name="camera" size={24} color="#fff" />
            </View>
            <Text style={styles.heroLabel}>Capturar</Text>
            <Text style={styles.heroTitle}>Novo{'\n'}Scanner</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.heroCardSecondary}
            activeOpacity={0.9}
            onPress={handleImportFile}
            disabled={isPicking}
          >
            <View style={[styles.heroIconWrap, styles.heroIconOrange]}>
              {isPicking ? (
                <ActivityIndicator size="small" color="#ea580c" />
              ) : (
                <FontAwesome name="cloud-upload" size={24} color="#ea580c" />
              )}
            </View>
            <Text style={styles.heroLabelSecondary}>Galeria</Text>
            <Text style={styles.heroTitleSecondary}>Importar{'\n'}Arquivo</Text>
          </TouchableOpacity>
        </View>

        {/* Premium Promo */}
        <TouchableOpacity
          style={styles.premiumBanner}
          activeOpacity={0.9}
          onPress={() => router.push('/premium')}
        >
          <View style={styles.premiumLeft}>
            <View style={styles.premiumIconWrap}>
              <FontAwesome name="bolt" size={20} color="#facc15" />
            </View>
            <View>
              <Text style={styles.premiumTitle}>Versão Premium</Text>
              <Text style={styles.premiumSub}>OCR Ilimitado e Cloud</Text>
            </View>
          </View>
          <FontAwesome name="chevron-right" size={18} color="#64748b" />
        </TouchableOpacity>

        {/* Recentes */}
        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Recentes</Text>
          <Link href="/(tabs)/historico" asChild>
            <TouchableOpacity>
              <Text style={styles.verTudo}>Ver tudo</Text>
            </TouchableOpacity>
          </Link>
        </View>

        <View style={styles.recentList}>
          {RECENT_ITEMS.map((item, i) => (
            <TouchableOpacity
              key={item.id}
              style={styles.recentCard}
              activeOpacity={0.98}
              onPress={() => router.push({ pathname: '/document-details', params: { title: item.title } })}
            >
              <View style={[styles.recentThumb, { backgroundColor: item.iconBg }]}>
                <FontAwesome name={item.icon as 'file-text'} size={22} color={i === 0 ? '#64748b' : '#2563eb'} />
              </View>
              <View style={styles.recentBody}>
                <Text style={styles.recentTitle} numberOfLines={1}>{item.title}</Text>
                <Text style={styles.recentMeta}>{item.size} · {item.date}</Text>
              </View>
              <TouchableOpacity style={styles.moreBtn}>
                <FontAwesome name="ellipsis-v" size={18} color="#94a3b8" />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 16 },
  heroRow: { flexDirection: 'row', gap: 16, marginBottom: 24 },
  heroCardPrimary: {
    flex: 1,
    backgroundColor: '#2563eb',
    borderRadius: 32,
    padding: 20,
    height: 192,
    justifyContent: 'space-between',
    ...Platform.select({
      ios: { shadowColor: '#2563eb', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 12 },
      android: { elevation: 6 },
    }),
  },
  heroIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroIconOrange: { backgroundColor: '#fff7ed' },
  heroLabel: { fontSize: 14, color: 'rgba(255,255,255,0.9)', fontWeight: '500' },
  heroTitle: { fontSize: 20, fontWeight: '700', color: '#fff', lineHeight: 26 },
  heroCardSecondary: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 32,
    padding: 20,
    height: 192,
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.06, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  heroLabelSecondary: { fontSize: 14, color: '#64748b', fontWeight: '500' },
  heroTitleSecondary: { fontSize: 20, fontWeight: '700', color: '#0f172a', lineHeight: 26 },
  premiumBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#0f172a',
    borderRadius: 16,
    padding: 16,
    marginBottom: 32,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 12 },
      android: { elevation: 4 },
    }),
  },
  premiumLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  premiumIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  premiumTitle: { color: '#fff', fontWeight: '600', fontSize: 14 },
  premiumSub: { color: '#94a3b8', fontSize: 12, marginTop: 2 },
  sectionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a' },
  verTudo: { fontSize: 14, fontWeight: '600', color: '#2563eb' },
  recentList: { gap: 12 },
  recentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  recentThumb: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  recentBody: { flex: 1, minWidth: 0 },
  recentTitle: { fontWeight: '600', color: '#0f172a', fontSize: 15 },
  recentMeta: { fontSize: 12, color: '#64748b', marginTop: 4 },
  moreBtn: { width: 32, height: 32, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
});
