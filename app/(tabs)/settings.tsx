import { Pressable, SafeAreaView, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

export default function SettingsRoute() {
  const { colors, isDark, setDarkTheme } = useAppTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={[styles.eyebrow, { color: colors.accent }]}>ТВОЁ ПРОСТРАНСТВО</Text>
          <Text style={[styles.title, { color: colors.text }]}>Настройки</Text>
          <Text style={[styles.subtitle, { color: colors.muted }]}>Немного настроек — и приложение будет ощущаться по-твоему.</Text>
        </View>

        <View style={[styles.profileCard, { backgroundColor: isDark ? '#292541' : '#E9ECFF' }]}>
          <View style={styles.appMark}>
            <Text style={styles.appMarkText}>s</Text>
            <View style={styles.markDot} />
          </View>
          <View style={styles.profileCopy}>
            <Text style={[styles.profileTitle, { color: colors.text }]}>Study with Love</Text>
            <Text style={[styles.profileCaption, { color: colors.muted }]}>ТВОЙ ПОМОЩНИК В УЧЁБЕ</Text>
          </View>
          <View style={[styles.versionPill, { backgroundColor: colors.accent + '20' }]}>
            <Text style={[styles.versionText, { color: colors.accent }]}>v1.0.4</Text>
          </View>
          <View style={[styles.profileOrb, { borderColor: isDark ? '#514A75' : '#D3D7FF' }]} />
        </View>

        <View style={styles.sectionHeading}>
          <View style={[styles.sectionIcon, { backgroundColor: colors.accent + '18' }]}>
            <Text style={[styles.sectionIconText, { color: colors.accent }]}>◐</Text>
          </View>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Внешний вид</Text>
            <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>Комфортная тема для занятий</Text>
          </View>
        </View>

        <View style={[styles.settingCard, { backgroundColor: colors.surface }]}>
          <View style={[styles.settingPreview, { backgroundColor: colors.accent + '18' }]}>
            <View style={[styles.previewWindow, { backgroundColor: colors.surface }]}>
              <View style={[styles.previewTop, { backgroundColor: colors.accent }]} />
              <View style={[styles.previewLine, { backgroundColor: colors.border }]} />
              <View style={[styles.previewLineShort, { backgroundColor: colors.border }]} />
            </View>
          </View>
          <View style={styles.settingCopy}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>Тёмная тема</Text>
            <Text style={[styles.description, { color: colors.muted }]}>Более спокойные оттенки для вечерней учёбы.</Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={setDarkTheme}
            trackColor={{ false: colors.border, true: colors.accent }}
            thumbColor="#FFFFFF"
            accessibilityLabel="Тёмная тема"
          />
        </View>

        <View style={styles.sectionHeading}>
          <View style={[styles.sectionIcon, { backgroundColor: '#E7F1FF' }]}>
            <Text style={[styles.sectionIconText, { color: '#648CCB' }]}>i</Text>
          </View>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>О приложении</Text>
            <Text style={[styles.sectionSubtitle, { color: colors.muted }]}>Важная информация</Text>
          </View>
        </View>

        <View style={[styles.infoCard, { backgroundColor: colors.surface }]}>
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.muted }]}>Название</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>Study with Love</Text>
          </View>
          <View style={[styles.separator, { backgroundColor: colors.border }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.muted }]}>Версия</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>1.0.4 (5)</Text>
          </View>
          <View style={[styles.separator, { backgroundColor: colors.border }]} />
          <View style={styles.infoRow}>
            <Text style={[styles.infoLabel, { color: colors.muted }]}>Платформа</Text>
            <Text style={[styles.infoValue, { color: colors.text }]}>Android</Text>
          </View>
        </View>

        <View style={[styles.noteCard, { backgroundColor: colors.surface }]}>
          <View style={[styles.noteIcon, { backgroundColor: '#E5F3EF' }]}>
            <Text style={styles.noteIconText}>✓</Text>
          </View>
          <View style={styles.noteCopy}>
            <Text style={[styles.noteTitle, { color: colors.text }]}>Твои данные под контролем</Text>
            <Text style={[styles.description, { color: colors.muted }]}>Задачи, ответы викторины и настройки темы сохраняются локально на устройстве.</Text>
          </View>
        </View>

        <Text style={[styles.footer, { color: colors.muted }]}>Создано для спокойной и продуктивной учёбы</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 19, paddingTop: 12, paddingBottom: 34 },
  header: { marginBottom: 22 },
  eyebrow: { fontSize: 9, fontWeight: '900', letterSpacing: 1.3, marginBottom: 7 },
  title: { fontSize: 29, fontWeight: '900', letterSpacing: -0.7, marginBottom: 6 },
  subtitle: { fontSize: 12, lineHeight: 18, maxWidth: 310 },
  profileCard: { minHeight: 88, borderRadius: 21, padding: 15, flexDirection: 'row', alignItems: 'center', overflow: 'hidden', marginBottom: 27 },
  appMark: { width: 47, height: 47, borderRadius: 16, backgroundColor: '#7D83D9', alignItems: 'center', justifyContent: 'center', marginRight: 12, overflow: 'hidden' },
  appMarkText: { color: '#FFFFFF', fontSize: 29, fontWeight: '900', fontStyle: 'italic', marginTop: -3 },
  markDot: { position: 'absolute', width: 6, height: 6, borderRadius: 3, right: 9, top: 9, backgroundColor: '#DCE0FF' },
  profileCopy: { flex: 1, zIndex: 1 },
  profileTitle: { fontSize: 15, fontWeight: '900', marginBottom: 4 },
  profileCaption: { fontSize: 7, fontWeight: '900', letterSpacing: 0.9 },
  versionPill: { borderRadius: 9, paddingHorizontal: 8, paddingVertical: 6, zIndex: 1 },
  versionText: { fontSize: 9, fontWeight: '900' },
  profileOrb: { position: 'absolute', width: 120, height: 120, borderRadius: 60, borderWidth: 1, right: -55, top: -65 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  sectionIcon: { width: 35, height: 35, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  sectionIconText: { fontSize: 19, fontWeight: '800' },
  sectionTitle: { fontSize: 14, fontWeight: '900' },
  sectionSubtitle: { fontSize: 9, marginTop: 3 },
  settingCard: { minHeight: 92, borderRadius: 19, padding: 13, flexDirection: 'row', alignItems: 'center', marginBottom: 27 },
  settingPreview: { width: 54, height: 54, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  previewWindow: { width: 31, height: 35, borderRadius: 7, padding: 5, justifyContent: 'center', gap: 4 },
  previewTop: { height: 5, borderRadius: 3, marginBottom: 2 },
  previewLine: { height: 3, width: '100%', borderRadius: 3 },
  previewLineShort: { height: 3, width: '65%', borderRadius: 3 },
  settingCopy: { flex: 1, paddingRight: 6 },
  settingTitle: { fontSize: 12, fontWeight: '900', marginBottom: 4 },
  description: { fontSize: 10, lineHeight: 15 },
  infoCard: { borderRadius: 19, paddingHorizontal: 15, marginBottom: 15 },
  infoRow: { minHeight: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  infoLabel: { fontSize: 11, fontWeight: '600' },
  infoValue: { fontSize: 11, fontWeight: '800' },
  separator: { height: StyleSheet.hairlineWidth, width: '100%' },
  noteCard: { borderRadius: 19, padding: 14, flexDirection: 'row', alignItems: 'center' },
  noteIcon: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  noteIconText: { color: '#438D78', fontSize: 17, fontWeight: '900' },
  noteCopy: { flex: 1 },
  noteTitle: { fontSize: 11, fontWeight: '900', marginBottom: 4 },
  footer: { textAlign: 'center', fontSize: 9, marginTop: 22 },
});
