import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useRouter } from 'expo-router';
import { sqlite } from '@/database/client';
import { useAppTheme } from '@/theme/ThemeProvider';

type HomeStats = { streak: number; sessions: number; record: number };
const emptyStats: HomeStats = { streak: 0, sessions: 0, record: 0 };

const sections = [
  { title: 'Планер', subtitle: 'Твои планы и задачи', icon: '▤', route: '/planner' as const, tint: '#E8E9FF', accent: '#7779D9' },
  { title: 'Викторина', subtitle: 'Проверь свои знания', icon: '✳', route: '/quiz' as const, tint: '#E4F0FF', accent: '#648CCB' },
  { title: 'Таймер фокуса', subtitle: 'Время для учёбы', icon: '◷', route: '/timer' as const, tint: '#E2F3F0', accent: '#55A69A' },
  { title: 'Достижения', subtitle: 'Замечай свой прогресс', icon: '✧', route: '/achievements' as const, tint: '#F2E9FF', accent: '#9A75D1' },
];

export function HomeScreen() {
  const { colors, isDark, toggleTheme } = useAppTheme();
  const router = useRouter();
  const [stats, setStats] = useState<HomeStats>(emptyStats);

  useFocusEffect(useCallback(() => {
    try {
      const sessions = sqlite.getAllSync<{ completed_at: number; duration_seconds: number }>(
        'SELECT completed_at, duration_seconds FROM study_sessions ORDER BY completed_at DESC',
      );
      const days = new Set(sessions.map((item) => {
        const date = new Date(item.completed_at);
        return date.getFullYear() + '-' + date.getMonth() + '-' + date.getDate();
      }));
      let streak = 0;
      const today = new Date();
      const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      const todayKey = cursor.getFullYear() + '-' + cursor.getMonth() + '-' + cursor.getDate();
      if (!days.has(todayKey)) cursor.setDate(cursor.getDate() - 1);
      while (days.has(cursor.getFullYear() + '-' + cursor.getMonth() + '-' + cursor.getDate())) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
      }
      setStats({
        streak,
        sessions: sessions.length,
        record: sessions.reduce((max, item) => Math.max(max, Math.round(item.duration_seconds / 60)), 0),
      });
    } catch {
      setStats(emptyStats);
    }
  }, []));

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.brandMark}><Text style={styles.brandMarkText}>✦</Text></View>
          <View style={styles.brandCopy}>
            <Text style={[styles.brand, { color: colors.text }]}>Study with Love</Text>
            <Text style={[styles.brandCaption, { color: colors.muted }]}>ТВОЁ ПРОСТРАНСТВО ДЛЯ РОСТА</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Переключить тему"
            onPress={toggleTheme}
            style={({ pressed }) => [styles.themeButton, { backgroundColor: colors.surface, opacity: pressed ? 0.7 : 1 }]}
          >
            <Text style={styles.themeIcon}>{isDark ? '☀' : '☾'}</Text>
          </Pressable>
        </View>

        <View style={[styles.welcome, { backgroundColor: isDark ? '#292541' : '#E9ECFF' }]}>
          <View style={styles.welcomeCopy}>
            <Text style={[styles.welcomeEyebrow, { color: colors.accent }]}>ТВОЙ НОВЫЙ ДЕНЬ</Text>
            <Text style={[styles.welcomeTitle, { color: colors.text }]}>Учись в своём ритме</Text>
            <Text style={[styles.welcomeText, { color: colors.muted }]}>Небольшие шаги каждый день приводят к большим результатам.</Text>
            <Pressable onPress={() => router.push('/timer')} style={({ pressed }) => [styles.startButton, { backgroundColor: colors.accent, opacity: pressed ? 0.8 : 1 }]}>
              <Text style={styles.startButtonText}>Начать занятие</Text>
              <Text style={styles.startArrow}>↗</Text>
            </Pressable>
          </View>
          <View style={styles.art}>
            <View style={[styles.artHalo, { backgroundColor: isDark ? '#3B345D' : '#D7DCFF' }]} />
            <Text style={styles.artBook}>📚</Text>
            <Text style={styles.artStar}>✦</Text>
            <Text style={styles.artDot}>✧</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Твой прогресс</Text>
          <Text style={[styles.sectionCaption, { color: colors.muted }]}>ВСЁ НАЧИНАЕТСЯ С МАЛОГО</Text>
        </View>
        <View style={styles.statsRow}>
          <StatCard icon="♨" value={String(stats.streak)} label="Дней подряд" color="#E58A69" colors={colors} />
          <StatCard icon="▣" value={String(stats.sessions)} label="Занятий" color="#7189D9" colors={colors} />
          <StatCard icon="✧" value={String(stats.record)} label="Рекорд, мин" color="#A17BD2" colors={colors} />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Твоё пространство</Text>
          <Text style={[styles.sectionCaption, { color: colors.muted }]}>ВЫБЕРИ РАЗДЕЛ</Text>
        </View>
        <View style={styles.grid}>
          {sections.map((item) => (
            <Pressable
              key={item.title}
              onPress={() => router.push(item.route)}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.featureCard,
                { backgroundColor: colors.surface, opacity: pressed ? 0.78 : 1 },
              ]}
            >
              <View style={styles.featureCopy}>
                <Text style={[styles.featureTitle, { color: colors.text }]}>{item.title}</Text>
                <Text style={[styles.featureSubtitle, { color: colors.muted }]}>{item.subtitle}</Text>
                <Text style={[styles.featureArrow, { color: item.accent }]}>Открыть  ↗</Text>
              </View>
              <View style={[styles.featureArt, { backgroundColor: isDark ? colors.background : item.tint }]}>
                <Text style={[styles.featureIcon, { color: item.accent }]}>{item.icon}</Text>
                <View style={[styles.featureSpark, { backgroundColor: item.accent }]} />
              </View>
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={() => router.push('/settings')}
          style={({ pressed }) => [styles.settingsLink, { backgroundColor: colors.surface, opacity: pressed ? 0.75 : 1 }]}
        >
          <Text style={[styles.settingsIcon, { color: colors.accent }]}>⚙</Text>
          <Text style={[styles.settingsText, { color: colors.text }]}>Настроить приложение</Text>
          <Text style={[styles.settingsChevron, { color: colors.muted }]}>›</Text>
        </Pressable>
        <Text style={[styles.footer, { color: colors.muted }]}>С заботой о твоём развитии  ·  Study with Love</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function StatCard({ icon, value, label, color, colors }: {
  icon: string; value: string; label: string; color: string;
  colors: { surface: string; text: string; muted: string };
}) {
  return (
    <View style={[styles.statCard, { backgroundColor: colors.surface }]}>
      <View style={[styles.statIconWrap, { backgroundColor: color + '18' }]}>
        <Text style={[styles.statIcon, { color }]}>{icon}</Text>
      </View>
      <Text style={[styles.statValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.muted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 28 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 19 },
  brandMark: { width: 39, height: 39, borderRadius: 14, backgroundColor: '#7D83D9', alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  brandMarkText: { color: '#FFFFFF', fontSize: 23, fontWeight: '700' },
  brandCopy: { flex: 1 },
  brand: { fontSize: 19, lineHeight: 23, fontWeight: '800', letterSpacing: -0.5 },
  brandCaption: { fontSize: 8, fontWeight: '800', letterSpacing: 1.05, marginTop: 3 },
  themeButton: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  themeIcon: { fontSize: 23, color: '#7779D9' },
  welcome: { borderRadius: 25, minHeight: 194, padding: 18, flexDirection: 'row', overflow: 'hidden', marginBottom: 25 },
  welcomeCopy: { flex: 1, justifyContent: 'center', paddingRight: 2 },
  welcomeEyebrow: { fontSize: 9, fontWeight: '900', letterSpacing: 1.3, marginBottom: 8 },
  welcomeTitle: { fontSize: 23, lineHeight: 28, fontWeight: '900', letterSpacing: -0.6, marginBottom: 7 },
  welcomeText: { fontSize: 11, lineHeight: 16, maxWidth: 220, marginBottom: 14 },
  startButton: { minHeight: 37, paddingHorizontal: 13, borderRadius: 12, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 10 },
  startButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  startArrow: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  art: { width: 96, alignItems: 'center', justifyContent: 'center' },
  artHalo: { position: 'absolute', width: 92, height: 92, borderRadius: 46, right: -5, top: 48 },
  artBook: { fontSize: 55 },
  artStar: { position: 'absolute', right: 4, top: 28, color: '#8B82DE', fontSize: 23 },
  artDot: { position: 'absolute', left: 0, bottom: 38, color: '#9D8BE6', fontSize: 20 },
  sectionHeader: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 11 },
  sectionTitle: { fontSize: 17, fontWeight: '900', letterSpacing: -0.3 },
  sectionCaption: { fontSize: 7, fontWeight: '800', letterSpacing: 0.75 },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 24 },
  statCard: { flex: 1, minHeight: 98, borderRadius: 17, padding: 10, alignItems: 'flex-start' },
  statIconWrap: { width: 25, height: 25, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginBottom: 5 },
  statIcon: { fontSize: 14, fontWeight: '800' },
  statValue: { fontSize: 21, lineHeight: 24, fontWeight: '900', fontVariant: ['tabular-nums'] },
  statLabel: { fontSize: 9, fontWeight: '600', marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10, marginBottom: 17 },
  featureCard: { width: '48.5%', minHeight: 116, borderRadius: 19, padding: 12, flexDirection: 'row', overflow: 'hidden' },
  featureCopy: { flex: 1, justifyContent: 'center', paddingRight: 2 },
  featureTitle: { fontSize: 13, lineHeight: 17, fontWeight: '900', marginBottom: 4 },
  featureSubtitle: { fontSize: 9, lineHeight: 13, minHeight: 26 },
  featureArrow: { fontSize: 9, fontWeight: '800', marginTop: 8 },
  featureArt: { width: 39, height: 53, borderRadius: 14, alignSelf: 'center', alignItems: 'center', justifyContent: 'center', marginLeft: 2 },
  featureIcon: { fontSize: 24, fontWeight: '600' },
  featureSpark: { width: 5, height: 5, borderRadius: 3, position: 'absolute', right: 5, top: 5, opacity: 0.65 },
  settingsLink: { minHeight: 49, borderRadius: 15, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center' },
  settingsIcon: { fontSize: 18, marginRight: 10 },
  settingsText: { flex: 1, fontSize: 11, fontWeight: '800' },
  settingsChevron: { fontSize: 22 },
  footer: { fontSize: 9, textAlign: 'center', marginTop: 18 },
});
