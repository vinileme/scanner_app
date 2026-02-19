import { View, Text, TouchableOpacity, ScrollView, StyleSheet, Platform, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const IMAGE_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.heic'];
function isImageUri(title?: string): boolean {
  if (!title) return true;
  const lower = title.toLowerCase();
  return IMAGE_EXTENSIONS.some((ext) => lower.endsWith(ext)) || !lower.endsWith('.pdf');
}

export default function DocumentDetailsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ title?: string; uri?: string }>();
  const insets = useSafeAreaInsets();
  const title = params.title ?? 'Documento';
  const uri = params.uri;
  const showAsImage = uri ? isImageUri(title) : false;

  const top = Platform.OS === 'ios' ? insets.top + 8 : 16;
  const bottom = Platform.OS === 'ios' ? insets.bottom + 24 : 24;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: top }]}>
        <TouchableOpacity style={styles.headerBtn} onPress={() => router.back()}>
          <FontAwesome name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle} numberOfLines={1}>{title}</Text>
          <Text style={styles.headerSub}>22 Out • 2.4 MB</Text>
        </View>
        <TouchableOpacity style={styles.headerBtn}>
          <FontAwesome name="ellipsis-v" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: 120 + bottom }}
        showsVerticalScrollIndicator={false}
      >
        {/* Toggle */}
        <View style={styles.toggleWrap}>
          <TouchableOpacity style={styles.toggleActive}>
            <Text style={styles.toggleActiveText}>Digitalização</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.toggleInactive}>
            <Text style={styles.toggleInactiveText}>Texto (OCR)</Text>
          </TouchableOpacity>
        </View>

        {/* Document preview */}
        <View style={[styles.docPreview, uri && showAsImage && styles.docPreviewImage]}>
          {uri && showAsImage ? (
            <Image
              source={{ uri }}
              style={styles.docImage}
              resizeMode="contain"
            />
          ) : uri && !showAsImage ? (
            <View style={styles.docPlaceholder}>
              <FontAwesome name="file-pdf-o" size={64} color="#94a3b8" style={{ marginBottom: 16 }} />
              <Text style={styles.pdfPlaceholderText}>Arquivo PDF</Text>
              <Text style={styles.pdfPlaceholderSub}>{title}</Text>
            </View>
          ) : (
            <View style={styles.docPlaceholder}>
              <View style={styles.docLine} />
              <View style={[styles.docLine, { width: '60%' }]} />
              <View style={[styles.docLine, { width: '80%' }]} />
              <View style={styles.docLine} />
              <View style={[styles.docLine, { width: '90%', marginTop: 24 }]} />
              <View style={styles.docLine} />
              <View style={[styles.docLine, { width: '70%' }]} />
            </View>
          )}
        </View>

        {/* Smart actions */}
        <Text style={styles.actionsTitle}>AÇÕES INTELIGENTES</Text>
        <TouchableOpacity style={styles.actionCard}>
          <View style={styles.actionLeft}>
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(59,130,246,0.15)' }]}>
              <FontAwesome name="file-text" size={20} color="#60a5fa" />
            </View>
            <View>
              <Text style={styles.actionLabel}>Copiar Texto</Text>
              <Text style={styles.actionHint}>Extrair conteúdo para área de transferência</Text>
            </View>
          </View>
          <FontAwesome name="chevron-right" size={18} color="#475569" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionCard}>
          <View style={styles.actionLeft}>
            <View style={[styles.actionIcon, { backgroundColor: 'rgba(34,197,94,0.15)' }]}>
              <FontAwesome name="share" size={20} color="#22c55e" />
            </View>
            <View>
              <Text style={styles.actionLabel}>Compartilhar PDF</Text>
              <Text style={styles.actionHint}>Enviar por WhatsApp ou E-mail</Text>
            </View>
          </View>
          <FontAwesome name="chevron-right" size={18} color="#475569" />
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom toolbar */}
      <View style={[styles.toolbar, { paddingBottom: bottom }]}>
        <TouchableOpacity style={styles.toolBtn}>
          <View style={styles.toolIconWrap}>
            <FontAwesome name="crop" size={24} color="#94a3b8" />
          </View>
          <Text style={styles.toolLabel}>Recortar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn}>
          <View style={styles.toolIconWrap}>
            <FontAwesome name="magic" size={24} color="#94a3b8" />
          </View>
          <Text style={styles.toolLabel}>Filtros</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtnCenter}>
          <View style={styles.toolIconCenter}>
            <FontAwesome name="file-text" size={28} color="#fff" />
          </View>
          <Text style={styles.toolLabelCenter}>OCR</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn}>
          <View style={styles.toolIconWrap}>
            <FontAwesome name="rotate-right" size={24} color="#94a3b8" />
          </View>
          <Text style={styles.toolLabel}>Girar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.toolBtn}>
          <View style={styles.toolIconWrap}>
            <FontAwesome name="trash" size={24} color="#94a3b8" />
          </View>
          <Text style={[styles.toolLabel, { color: '#f87171' }]}>Excluir</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f172a' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
    backgroundColor: 'rgba(15,23,42,0.95)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  headerBtn: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  headerCenter: { flex: 1, alignItems: 'center', marginHorizontal: 8 },
  headerTitle: { color: '#fff', fontWeight: '600', fontSize: 16 },
  headerSub: { color: '#94a3b8', fontSize: 12, marginTop: 2 },
  scroll: { flex: 1 },
  toggleWrap: {
    flexDirection: 'row',
    backgroundColor: '#1e293b',
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 24,
    padding: 4,
    borderRadius: 12,
    alignSelf: 'center',
    maxWidth: 320,
  },
  toggleActive: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    backgroundColor: '#fff',
  },
  toggleActiveText: { color: '#0f172a', fontSize: 14, fontWeight: '600', textAlign: 'center' },
  toggleInactive: { flex: 1, paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
  toggleInactiveText: { color: '#94a3b8', fontSize: 14, fontWeight: '500', textAlign: 'center' },
  docPreview: {
    marginHorizontal: 16,
    aspectRatio: 3 / 4,
    maxHeight: 420,
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    padding: 32,
  },
  docPreviewImage: {
    padding: 0,
  },
  docImage: {
    width: '100%',
    height: '100%',
    minHeight: 280,
  },
  docPlaceholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  pdfPlaceholderText: {
    color: '#64748b',
    fontSize: 16,
    fontWeight: '600',
  },
  pdfPlaceholderSub: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 8,
    textAlign: 'center',
  },
  docLine: {
    height: 8,
    backgroundColor: '#e2e8f0',
    borderRadius: 4,
    marginBottom: 12,
    width: '100%',
  },
  actionsTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 1.5,
    marginTop: 32,
    marginBottom: 12,
    marginHorizontal: 16,
  },
  actionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#1e293b',
    marginHorizontal: 16,
    marginBottom: 12,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(51,65,85,0.5)',
  },
  actionLeft: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  actionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionLabel: { color: '#fff', fontWeight: '500', fontSize: 15 },
  actionHint: { color: '#94a3b8', fontSize: 12, marginTop: 2 },
  toolbar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingTop: 16,
    backgroundColor: '#0f172a',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.05)',
  },
  toolBtn: { alignItems: 'center', flex: 1 },
  toolIconWrap: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#1e293b',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolLabel: { fontSize: 10, fontWeight: '500', color: '#94a3b8', marginTop: 6 },
  toolBtnCenter: { alignItems: 'center', flex: 1 },
  toolIconCenter: {
    width: 64,
    height: 64,
    marginTop: -32,
    borderRadius: 32,
    backgroundColor: '#2563eb',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 4,
    borderColor: '#0f172a',
  },
  toolLabelCenter: { fontSize: 10, fontWeight: '500', color: '#60a5fa', marginTop: 6 },
});
