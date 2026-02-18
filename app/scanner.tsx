import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const MODES = ['OCR', 'ID Card', 'Documento', 'QR Code'];
const ACTIVE_MODE_INDEX = 2;

export default function ScannerScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const top = Platform.OS === 'ios' ? insets.top + 8 : 24;
  const bottom = Platform.OS === 'ios' ? insets.bottom + 24 : 32;

  return (
    <View style={styles.container}>
      {/* Camera placeholder / overlay */}
      <View style={styles.cameraPlaceholder}>
        <View style={styles.overlay} />
      </View>

      {/* Edge detection frame */}
      <View style={styles.frame} pointerEvents="none">
        <View style={styles.cornerTL} />
        <View style={styles.cornerTR} />
        <View style={styles.cornerBL} />
        <View style={styles.cornerBR} />
        <View style={styles.dashedBorder} />
      </View>

      {/* Top bar */}
      <View style={[styles.topBar, { top }]}>
        <TouchableOpacity style={styles.topBtn} onPress={() => router.back()}>
          <FontAwesome name="times" size={24} color="#fff" />
        </TouchableOpacity>
        <View style={styles.topRight}>
          <TouchableOpacity style={styles.topBtn}>
            <FontAwesome name="flash" size={20} color="#fff" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.autoBtn}>
            <Text style={styles.autoBtnText}>AUTO</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Guidance */}
      <View style={styles.guidance}>
        <View style={styles.guidancePill}>
          <FontAwesome name="qrcode" size={16} color="#93c5fd" />
          <Text style={styles.guidanceText}>Segure firme</Text>
        </View>
      </View>

      {/* Spacer */}
      <View style={{ flex: 1 }} />

      {/* Bottom */}
      <View style={[styles.footer, { paddingBottom: bottom }]}>
        <View style={styles.modesRow}>
          {MODES.map((mode, i) => (
            <Text
              key={mode}
              style={[styles.modeText, i === ACTIVE_MODE_INDEX && styles.modeTextActive]}
            >
              {mode}
            </Text>
          ))}
        </View>

        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.galleryBtn}
            onPress={() => router.replace('/(tabs)/historico')}
          >
            <FontAwesome name="image" size={22} color="rgba(255,255,255,0.9)" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.shutterBtn}
            activeOpacity={0.9}
            onPress={() => router.push({ pathname: '/document-details', params: { title: 'Documento escaneado' } })}
          >
            <View style={styles.shutterInner} />
          </TouchableOpacity>

          <View style={styles.pageCounter}>
            <View style={styles.pageBadge}>
              <Text style={styles.pageNum}>1</Text>
            </View>
            <View style={styles.pagePlus}>
              <FontAwesome name="plus" size={10} color="#fff" />
            </View>
          </View>
        </View>

        <Text style={styles.helperText}>Posicionar documento</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  cameraPlaceholder: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#1a1a1a',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  frame: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dashedBorder: {
    position: 'absolute',
    width: '78%',
    aspectRatio: 0.65,
    maxHeight: '55%',
    borderWidth: 2,
    borderColor: 'rgba(59, 130, 246, 0.8)',
    borderStyle: 'dashed',
    borderRadius: 4,
  },
  cornerTL: {
    position: 'absolute',
    top: '20%',
    left: '10%',
    width: 32,
    height: 32,
    borderTopWidth: 3,
    borderLeftWidth: 3,
    borderColor: '#3b82f6',
    borderTopLeftRadius: 8,
  },
  cornerTR: {
    position: 'absolute',
    top: '20%',
    right: '10%',
    width: 32,
    height: 32,
    borderTopWidth: 3,
    borderRightWidth: 3,
    borderColor: '#3b82f6',
    borderTopRightRadius: 8,
  },
  cornerBL: {
    position: 'absolute',
    bottom: '22%',
    left: '10%',
    width: 32,
    height: 32,
    borderBottomWidth: 3,
    borderLeftWidth: 3,
    borderColor: '#3b82f6',
    borderBottomLeftRadius: 8,
  },
  cornerBR: {
    position: 'absolute',
    bottom: '22%',
    right: '10%',
    width: 32,
    height: 32,
    borderBottomWidth: 3,
    borderRightWidth: 3,
    borderColor: '#3b82f6',
    borderBottomRightRadius: 8,
  },
  topBar: {
    position: 'absolute',
    left: 24,
    right: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 20,
  },
  topBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  topRight: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  autoBtn: {
    paddingHorizontal: 16,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
  },
  autoBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  guidance: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: '28%',
    alignItems: 'center',
    zIndex: 20,
  },
  guidancePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: 'rgba(0,0,0,0.6)',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  guidanceText: { color: '#fff', fontSize: 12, fontWeight: '500' },
  footer: {
    paddingHorizontal: 32,
    alignItems: 'center',
    zIndex: 20,
  },
  modesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    marginBottom: 32,
  },
  modeText: { color: 'rgba(255,255,255,0.4)', fontSize: 14, fontWeight: '600' },
  modeTextActive: { color: '#facc15' },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  galleryBtn: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: '#334155',
    borderWidth: 1,
    borderColor: '#475569',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterBtn: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#fff',
  },
  pageCounter: {
    width: 48,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageBadge: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#334155',
    borderWidth: 1,
    borderColor: '#475569',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pageNum: { color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: '700' },
  pagePlus: {
    position: 'absolute',
    top: -4,
    right: 4,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#3b82f6',
    borderWidth: 1,
    borderColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  helperText: {
    marginTop: 24,
    color: 'rgba(255,255,255,0.3)',
    fontSize: 10,
    fontWeight: '500',
    letterSpacing: 2,
  },
});
