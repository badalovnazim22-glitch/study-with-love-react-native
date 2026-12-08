import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme/ThemeProvider';

const features = [
  { icon: '🗓️', title: 'Планер', subtitle: 'Планы и задачи', tone: '#E9E2FF' },
  { icon: '🧠', title: 'Викторина', subtitle: 'Тренируй знания', tone: '#DDEEFF' },
  { icon: '🏆', title: 'Достижения', subtitle: 'Твои результаты', tone: '#FFF0D8' },
  { icon: '🌿', title: 'Атмосфера', subtitle: 'Время для фокуса', tone: '#DDF3E8' },
  { icon: '📖', title: 'Дневник', subtitle: 'Мысли и заметки', tone: '#FFE5EC' },
  { icon: '✨', title: 'Помощник', subtitle: 'Поддержка в учёбе', tone: '#E3E9FF' },
];

export function HomeScreen() {
  const { colors, isDark, toggleTheme } = useAppTheme();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topRow}>
          <View>
            <Text style={[styles.eyebrow, { color: colors.muted }]}>ТВОЁ УЧЕБНОЕ ПРОСТРАНСТВО</Text>
            <Text style={[styles.greeting, { color: colors.text }]}>Привет! ✨</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Переключить тему"
            onPress={toggleTheme}
            style={({ pressed }) => [styles.themeButton, { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.7 : 1 }]}
          >
            <Text style={[styles.themeIcon, { color: colors.text }]}>{isDark ? '☀️' : '🌙'}</Text>
          </Pressable>
        </View>

        <View style={[styles.hero, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.heroCopy}>
            <Text style={[styles.heroLabel, { color: colors.accent }]}>STUDY WITH LOVE</Text>
            <Text style={[styles.heroTitle, { color: colors.text }]}>Маленькие шаги — большие результаты</Text>
            <Text style={[styles.heroText, { color: colors.muted }]}>Создай свой ритм и двигайся к целям каждый день.</Text>
          </View>
          <View style={styles.heroArt}>
            <Text style={styles.heroEmoji}>📚</Text>
            <Text style={styles.heroSparkle}>✦</Text>
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Твой прогресс</Text>
          <Text style={[styles.sectionHint, { color: colors.muted }]}>Начни сегодня</Text>
        </View>
        <View style={styles.statsRow}>
          <StatCard value="0" label="Дней подряд" icon="🔥" colors={colors} />
          <StatCard value="0" label="Занятий" icon="📘" colors={colors} />
          <StatCard value="0" label="Рекорд" icon="⭐" colors={colors} />
        </View>

        <View style={[styles.goalCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.goalTop}>
            <View style={styles.goalIcon}><Text style={styles.goalEmoji}>🎯</Text></View>
            <View style={styles.goalCopy}>
              <Text style={[styles.goalTitle, { color: colors.text }]}>Цель на сегодня</Text>
              <Text style={[styles.goalSub, { color: colors.muted }]}>Выполни первое занятие, чтобы начать</Text>
            </View>
            <Text style={[styles.goalPercent, { color: colors.accent }]}>0%</Text>
          </View>
          <View style={[styles.track, { backgroundColor: colors.border }]}>
            <View style={[styles.trackFill, { backgroundColor: colors.accent, width: '0%' }]} />
          </View>
        </View>

        <View style={styles.sectionHeading}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Твоё пространство</Text>
          <Text style={[styles.sectionHint, { color: colors.muted }]}>Выбери раздел</Text>
        </View>
        <View style={styles.featureGrid}>
          {features.map((feature) => (
            <Pressable
              key={feature.title}
              accessibilityRole="button"
              style={({ pressed }) => [styles.featureCard, { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.78 : 1 }]}
            >
              <View style={[styles.featureIcon, { backgroundColor: isDark ? colors.background : feature.tone }]}>
                <Text style={styles.featureEmoji}>{feature.icon}</Text>
              </View>
              <View style={styles.featureCopy}>
                <Text style={[styles.featureTitle, { color: colors.text }]}>{feature.title}</Text>
                <Text style={[styles.featureSub, { color: colors.muted }]}>{feature.subtitle}</Text>
              </View>
              <Text style={[styles.chevron, { color: colors.muted }]}>›</Text>
            </Pressable>
          ))}
        </View>
        <Text style={[styles.footer, { color: colors.muted }]}>Каждый день — новая возможность 🌷</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ value, label, icon, colors }: { value: string; label: string; icon: string; colors: { surface: string; border: string; text: string; muted: string } }) {
  return (
    <View style={[styles.statCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <Text style={styles.statIcon}>{icon}</Text>
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 32 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.1, marginBottom: 5 },
  greeting: { fontSize: 29, lineHeight: 36, fontWeight: '800' },
  themeButton: { width: 44, height: 44, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  themeIcon: { fontSize: 19 },
  hero: { borderRadius: 25, borderWidth: 1, padding: 20, flexDirection: 'row', alignItems: 'center', minHeight: 166, marginBottom: 25, overflow: 'hidden' },
  heroCopy: { flex: 1, paddingRight: 8 },
  heroLabel: { fontSize: 10, fontWeight: '800', letterSpacing: 1.4, marginBottom: 9 },
  heroTitle: { fontSize: 20, lineHeight: 25, fontWeight: '800', marginBottom: 7 },
  heroText: { fontSize: 12, lineHeight: 18 },
  heroArt: { width: 86, height: 100, alignItems: 'center', justifyContent: 'center' },
  heroEmoji: { fontSize: 54 },
  heroSparkle: { position: 'absolute', right: 1, top: 4, fontSize: 24, color: '#A58BEA' },
  sectionHeading: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12 },
  sectionTitle: { fontSize: 19, fontWeight: '800' },
  sectionHint: { fontSize: 11, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 9, marginBottom: 22 },
  statCard: { flex: 1, minHeight: 105, borderRadius: 19, borderWidth: 1, padding: 12, alignItems: 'flex-start' },
  statIcon: { fontSize: 17, marginBottom: 7 },
  statValue: { fontSize: 23, fontWeight: '800', lineHeight: 27 },
  statLabel: { fontSize: 10, fontWeight: '600', marginTop: 3 },
  goalCard: { borderRadius: 21, borderWidth: 1, padding: 16, marginBottom: 25 },
  goalTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 14 },
  goalIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: '#EAE3FF', alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  goalEmoji: { fontSize: 20 },
  goalCopy: { flex: 1 },
  goalTitle: { fontSize: 14, fontWeight: '800', marginBottom: 3 },
  goalSub: { fontSize: 10, lineHeight: 14 },
  goalPercent: { fontSize: 17, fontWeight: '800' },
  track: { height: 7, borderRadius: 10, overflow: 'hidden' },
  trackFill: { height: 7, borderRadius: 10 },
  featureGrid: { gap: 10 },
  featureCard: { minHeight: 76, borderRadius: 19, borderWidth: 1, padding: 12, flexDirection: 'row', alignItems: 'center' },
  featureIcon: { width: 48, height: 48, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  featureEmoji: { fontSize: 23 },
  featureCopy: { flex: 1 },
  featureTitle: { fontSize: 14, fontWeight: '800', marginBottom: 4 },
  featureSub: { fontSize: 11, fontWeight: '500' },
  chevron: { fontSize: 25, marginLeft: 8 },
  footer: { textAlign: 'center', fontSize: 11, marginTop: 24 },
});
