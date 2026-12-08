import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

export function HomeScreen() {
  const { colors, isDark, toggleTheme } = useAppTheme();
  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.kicker, { color: colors.accent }]}>ТВОЁ ПРОСТРАНСТВО ДЛЯ УЧЁБЫ</Text>
      <Text style={[styles.title, { color: colors.text }]}>Study with Love</Text>
      <Text style={[styles.subtitle, { color: colors.muted }]}>Учись в своём ритме. Планируй, открывай новое и отмечай свой прогресс.</Text>
      <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Новый старт</Text>
        <Text style={[styles.subtitle, { color: colors.muted, marginBottom: 0 }]}>Здесь появятся занятия, цели и ежедневный прогресс.</Text>
      </View>
      <Pressable onPress={toggleTheme} style={({ pressed }) => [styles.button, { backgroundColor: colors.accent, opacity: pressed ? 0.8 : 1 }]}>
        <Text style={styles.buttonText}>Переключить тему · {isDark ? 'Тёмная' : 'Светлая'}</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24 },
  kicker: { fontSize: 11, fontWeight: '700', letterSpacing: 1.2, marginBottom: 8 },
  title: { fontSize: 34, lineHeight: 40, fontWeight: '800', marginBottom: 10 },
  subtitle: { fontSize: 16, lineHeight: 24, marginBottom: 24 },
  card: { padding: 22, borderWidth: 1, borderRadius: 24, marginBottom: 18 },
  cardTitle: { fontSize: 19, fontWeight: '700', marginBottom: 8 },
  button: { minHeight: 52, borderRadius: 18, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  buttonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
});