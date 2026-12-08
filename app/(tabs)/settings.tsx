import { Pressable, SafeAreaView, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

export default function SettingsRoute() {
  const { colors, isDark, setDarkTheme } = useAppTheme();
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.eyebrow, { color: colors.accent }]}>ПЕРСОНАЛИЗАЦИЯ</Text>
        <Text style={[styles.title, { color: colors.text }]}>Настройки</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Настрой приложение под свой ритм и настроение.</Text>

        <Text style={[styles.section, { color: colors.text }]}>Внешний вид</Text>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.settingCopy}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>Тёмная тема</Text>
            <Text style={[styles.description, { color: colors.muted }]}>Более мягкое оформление для занятий вечером.</Text>
          </View>
          <Switch value={isDark} onValueChange={setDarkTheme} trackColor={{ false: colors.border, true: colors.accent }} thumbColor="#FFFFFF" />
        </View>

        <Text style={[styles.section, { color: colors.text }]}>О приложении</Text>
        <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.settingCopy}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>Study with Love</Text>
            <Text style={[styles.description, { color: colors.muted }]}>Твой личный помощник в учёбе.</Text>
          </View>
          <Text style={[styles.version, { color: colors.muted }]}>v1.0.0</Text>
        </View>
        <View style={[styles.note, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.noteTitle, { color: colors.text }]}>Твои данные</Text>
          <Text style={[styles.description, { color: colors.muted }]}>Задачи планера, ответы викторины и выбранная тема хранятся локально на устройстве.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1 }, content: { padding: 20, paddingBottom: 40 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 7 },
  title: { fontSize: 30, fontWeight: '800', marginBottom: 7 },
  subtitle: { fontSize: 14, lineHeight: 21, marginBottom: 27 },
  section: { fontSize: 17, fontWeight: '800', marginBottom: 12, marginTop: 5 },
  card: { borderWidth: 1, borderRadius: 18, padding: 16, minHeight: 76, flexDirection: 'row', alignItems: 'center', marginBottom: 22 },
  settingCopy: { flex: 1, paddingRight: 10 },
  settingTitle: { fontSize: 14, fontWeight: '800', marginBottom: 5 },
  description: { fontSize: 12, lineHeight: 18 },
  version: { fontSize: 11, fontWeight: '700' },
  note: { borderWidth: 1, borderRadius: 18, padding: 16 },
  noteTitle: { fontSize: 14, fontWeight: '800', marginBottom: 6 },
});