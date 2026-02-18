import { View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { AppHeader } from '@/components/AppHeader';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const CATEGORIES = ['Todos', 'PDFs', 'Imagens', 'Contratos', 'Faturas'];

const THIS_WEEK = [
  { id: '1', title: 'Contrato Aluguel 2024', tag: 'Legal', tagColor: '#dbeafe', tagText: '#2563eb', size: '2.4 MB', date: 'Hoje, 10:42', type: 'pdf' },
  { id: '2', title: 'Comprovante Uber', tag: 'Despesa', tagColor: '#e0e7ff', tagText: '#4f46e5', size: '840 KB', date: 'Ontem', type: 'receipt' },
  { id: '3', title: 'CNH Digital', tag: 'Pessoal', tagColor: '#d1fae5', tagText: '#059669', size: '3.1 MB', date: 'Segunda', type: 'scan' },
];

const LAST_MONTH = [
  { id: '4', title: 'Foto Quadro Branco', tag: 'Trabalho', tagColor: '#ffedd5', tagText: '#ea580c', size: '5.2 MB', date: '12 Out', type: 'image' },
  { id: '5', title: 'Proposta Comercial v2', tag: 'Negócios', tagColor: '#dbeafe', tagText: '#2563eb', size: '1.8 MB', date: '08 Out', type: 'docx' },
  { id: '6', title: 'Apólice Seguro 2023', tag: 'Importante', tagColor: '#ffe4e6', tagText: '#e11d48', size: '4.1 MB', date: '01 Out', type: 'warning' },
];

function DocCard({
  title,
  tag,
  tagColor,
  tagText,
  size,
  date,
  type,
  onPress,
}: {
  title: string;
  tag: string;
  tagColor: string;
  tagText: string;
  size: string;
  date: string;
  type: string;
  onPress: () => void;
}) {
  const iconMap: Record<string, keyof React.ComponentProps<typeof FontAwesome>['name']> = {
    pdf: 'file-text',
    receipt: 'file-text',
    scan: 'qrcode',
    image: 'image',
    docx: 'file-text',
    warning: 'exclamation-triangle',
  };
  const icon = iconMap[type] ?? 'file-text';
  const iconColor = type === 'pdf' || type === 'docx' ? '#64748b' : type === 'receipt' ? '#4f46e5' : type === 'scan' ? '#059669' : type === 'image' ? '#ea580c' : '#e11d48';

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.98} onPress={onPress}>
      <View style={[styles.thumb, { backgroundColor: tagColor }]}>
        <FontAwesome name={icon} size={24} color={iconColor} />
      </View>
      <View style={styles.cardBody}>
        <Text style={styles.cardTitle} numberOfLines={1}>{title}</Text>
        <View style={styles.cardMetaRow}>
          <View style={[styles.tag, { backgroundColor: tagColor }]}>
            <Text style={[styles.tagText, { color: tagText }]}>{tag}</Text>
          </View>
          <Text style={styles.cardMeta}>{size} · {date}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.moreBtn}>
        <FontAwesome name="ellipsis-v" size={18} color="#cbd5e1" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export default function HistoricoScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      <AppHeader title="Biblioteca" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Search */}
        <View style={styles.searchWrap}>
          <FontAwesome name="search" size={20} color="#94a3b8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Buscar por nome ou data..."
            placeholderTextColor="#94a3b8"
          />
          <TouchableOpacity style={styles.filterBtn}>
            <FontAwesome name="sliders" size={18} color="#64748b" />
          </TouchableOpacity>
        </View>

        {/* Categories */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
          style={styles.categories}
        >
          {CATEGORIES.map((cat, i) => (
            <TouchableOpacity
              key={cat}
              style={[styles.chip, i === 0 && styles.chipActive]}
              activeOpacity={0.8}
            >
              <Text style={[styles.chipText, i === 0 && styles.chipTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>ESTA SEMANA</Text>
          <View style={styles.cardList}>
            {THIS_WEEK.map((doc) => (
              <DocCard
                key={doc.id}
                title={doc.title}
                tag={doc.tag}
                tagColor={doc.tagColor}
                tagText={doc.tagText}
                size={doc.size}
                date={doc.date}
                type={doc.type}
                onPress={() => router.push({ pathname: '/document-details', params: { title: doc.title } })}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>MÊS PASSADO</Text>
          <View style={styles.cardList}>
            {LAST_MONTH.map((doc) => (
              <DocCard
                key={doc.id}
                title={doc.title}
                tag={doc.tag}
                tagColor={doc.tagColor}
                tagText={doc.tagText}
                size={doc.size}
                date={doc.date}
                type={doc.type}
                onPress={() => router.push({ pathname: '/document-details', params: { title: doc.title } })}
              />
            ))}
          </View>
        </View>

        <Text style={styles.endHint}>Você chegou ao fim da lista</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  scroll: { flex: 1 },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 24,
    marginBottom: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    paddingLeft: 16,
    paddingRight: 8,
    paddingVertical: 14,
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 4 },
      android: { elevation: 2 },
    }),
  },
  searchIcon: { marginRight: 12 },
  searchInput: { flex: 1, fontSize: 14, color: '#0f172a', paddingVertical: 0 },
  filterBtn: { padding: 8 },
  categories: { marginBottom: 8 },
  categoriesContent: { paddingHorizontal: 24, gap: 12, paddingBottom: 8 },
  chip: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e2e8f0',
    marginRight: 12,
  },
  chipActive: {
    backgroundColor: '#0f172a',
    borderColor: '#0f172a',
  },
  chipText: { fontSize: 12, fontWeight: '600', color: '#475569' },
  chipTextActive: { color: '#fff' },
  section: { paddingHorizontal: 24, marginBottom: 24 },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '700',
    color: '#94a3b8',
    letterSpacing: 1.5,
    marginBottom: 12,
    paddingLeft: 4,
  },
  cardList: { gap: 12 },
  card: {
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
  thumb: {
    width: 56,
    height: 56,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardBody: { flex: 1, minWidth: 0 },
  cardTitle: { fontWeight: '600', color: '#0f172a', fontSize: 15 },
  cardMetaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 6, flexWrap: 'wrap' },
  tag: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  tagText: { fontSize: 10, fontWeight: '700' },
  cardMeta: { fontSize: 12, color: '#94a3b8' },
  moreBtn: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  endHint: { textAlign: 'center', color: '#cbd5e1', fontSize: 12, paddingVertical: 24 },
});
