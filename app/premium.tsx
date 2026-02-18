import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const FEATURES = [
  { icon: 'qrcode' as const, iconBg: '#dbeafe', title: 'OCR Ilimitado', sub: 'Converta imagens em texto sem limites' },
  { icon: 'cloud' as const, iconBg: '#f3e8ff', title: 'Backup em Nuvem', sub: 'Sincronize em todos os dispositivos' },
  { icon: 'ban' as const, iconBg: '#ffedd5', title: 'Sem Anúncios', sub: 'Experiência 100% livre de interrupções' },
];

export default function PremiumScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const top = Platform.OS === 'ios' ? insets.top + 8 : 16;
  const bottom = Platform.OS === 'ios' ? insets.bottom + 24 : 24;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { top }]}>
        <TouchableOpacity style={styles.closeBtn} onPress={() => router.back()}>
          <FontAwesome name="times" size={24} color="#0f172a" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.restoreBtn}>
          <Text style={styles.restoreText}>Restaurar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: 100 + bottom }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.gradientBg} />
          <View style={styles.proBadge}>
            <FontAwesome name="bolt" size={48} color="#fff" />
            <View style={styles.proLabel}>
              <Text style={styles.proLabelText}>PRO</Text>
            </View>
          </View>
          <Text style={styles.heroTitle}>
            Desbloqueie todo{'\n'}
            <Text style={styles.heroTitleAccent}>o seu potencial</Text>
          </Text>
          <Text style={styles.heroSub}>
            Remova limites, elimine anúncios e acesse recursos exclusivos de nuvem.
          </Text>
        </View>

        {/* Features */}
        <View style={styles.features}>
          {FEATURES.map((f) => (
            <View key={f.title} style={styles.featureCard}>
              <View style={[styles.featureIcon, { backgroundColor: f.iconBg }]}>
                <FontAwesome name={f.icon} size={24} color={f.iconBg === '#dbeafe' ? '#2563eb' : f.iconBg === '#f3e8ff' ? '#7c3aed' : '#ea580c'} />
              </View>
              <View style={styles.featureText}>
                <Text style={styles.featureTitle}>{f.title}</Text>
                <Text style={styles.featureSub}>{f.sub}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Plans */}
        <Text style={styles.plansTitle}>Escolha seu plano</Text>

        <TouchableOpacity style={styles.planCardSelected}>
          <View style={styles.planLeft}>
            <View style={styles.planRadioSelected}>
              <FontAwesome name="check" size={12} color="#fff" />
            </View>
            <View>
              <View style={styles.planRow}>
                <Text style={styles.planName}>Anual</Text>
                <View style={styles.badgeOff}>
                  <Text style={styles.badgeOffText}>-50% OFF</Text>
                </View>
              </View>
              <Text style={styles.planPriceSub}>R$ 9,90 / mês</Text>
            </View>
          </View>
          <View style={styles.planRight}>
            <Text style={styles.planPrice}>R$ 118,80</Text>
            <Text style={styles.planPriceOld}>R$ 239,00</Text>
          </View>
        </TouchableOpacity>
        <View style={styles.badgeBest}>
          <Text style={styles.badgeBestText}>MELHOR VALOR</Text>
        </View>

        <TouchableOpacity style={styles.planCard}>
          <View style={styles.planLeft}>
            <View style={styles.planRadio} />
            <View>
              <Text style={styles.planName}>Mensal</Text>
              <Text style={styles.planPriceSub}>Cobrado mensalmente</Text>
            </View>
          </View>
          <View style={styles.planRight}>
            <Text style={styles.planPrice}>R$ 19,90</Text>
            <Text style={styles.planPriceSub}>/mês</Text>
          </View>
        </TouchableOpacity>

        <Text style={styles.disclaimer}>
          A assinatura é renovada automaticamente. Cancele a qualquer momento nas configurações da loja pelo menos 24h antes do fim do período.
        </Text>
      </ScrollView>

      {/* CTA Footer */}
      <View style={[styles.footer, { paddingBottom: bottom + 8 }]}>
        <TouchableOpacity style={styles.ctaBtn} activeOpacity={0.9}>
          <Text style={styles.ctaText}>Assinar Agora</Text>
          <FontAwesome name="arrow-right" size={20} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.ctaHint}>7 dias grátis, depois R$ 118,80/ano</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: {
    position: 'absolute',
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 50,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  restoreBtn: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  restoreText: { fontSize: 14, fontWeight: '600', color: '#475569' },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24 },
  hero: {
    paddingTop: 112,
    paddingBottom: 40,
    alignItems: 'center',
  },
  gradientBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 480,
    backgroundColor: '#dbeafe',
    borderBottomLeftRadius: 48,
    borderBottomRightRadius: 48,
  },
  proBadge: {
    width: 96,
    height: 96,
    borderRadius: 32,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    ...Platform.select({
      ios: { shadowColor: '#2563eb', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16 },
      android: { elevation: 12 },
    }),
  },
  proLabel: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#f59e0b',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  proLabelText: { color: '#fff', fontSize: 10, fontWeight: '800' },
  heroTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#0f172a',
    textAlign: 'center',
    lineHeight: 36,
    marginBottom: 12,
  },
  heroTitleAccent: { color: '#2563eb' },
  heroSub: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
    maxWidth: 260,
    lineHeight: 22,
  },
  features: { gap: 16, marginBottom: 32 },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  featureIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureText: {},
  featureTitle: { fontWeight: '700', color: '#0f172a', fontSize: 14 },
  featureSub: { color: '#64748b', fontSize: 12, marginTop: 2 },
  plansTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0f172a',
    textAlign: 'center',
    marginBottom: 24,
  },
  planCardSelected: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: '#2563eb',
    marginBottom: 8,
  },
  badgeBest: {
    alignSelf: 'center',
    marginTop: -16,
    marginBottom: 16,
    backgroundColor: '#2563eb',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    zIndex: 10,
  },
  badgeBestText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  planCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginBottom: 32,
  },
  planLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  planRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#e2e8f0',
  },
  planRadioSelected: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
  },
  planRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  planName: { fontWeight: '700', color: '#0f172a', fontSize: 16 },
  badgeOff: { backgroundColor: '#dcfce7', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 10 },
  badgeOffText: { color: '#15803d', fontSize: 10, fontWeight: '700' },
  planPriceSub: { color: '#64748b', fontSize: 12, marginTop: 2 },
  planRight: { alignItems: 'flex-end' },
  planPrice: { fontSize: 18, fontWeight: '700', color: '#0f172a' },
  planPriceOld: { fontSize: 12, color: '#94a3b8', textDecorationLine: 'line-through', marginTop: 2 },
  disclaimer: {
    fontSize: 10,
    color: '#94a3b8',
    textAlign: 'center',
    lineHeight: 16,
    paddingHorizontal: 16,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 24,
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9',
  },
  ctaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    backgroundColor: '#0f172a',
    paddingVertical: 16,
    borderRadius: 16,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.1, shadowRadius: 8 },
      android: { elevation: 4 },
    }),
  },
  ctaText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  ctaHint: { textAlign: 'center', marginTop: 12, fontSize: 12, color: '#64748b', fontWeight: '500' },
});
