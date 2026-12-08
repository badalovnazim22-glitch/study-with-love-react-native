import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useRouter } from 'expo-router';
import { sqlite } from '@/database/client';
import { useAppTheme } from '@/theme/ThemeProvider';

type HomeStats = { streak: number; sessions: number; record: number };
const emptyStats: HomeStats = { streak: 0, sessions: 0, record: 0 };

const sections = [
  { title: 'Планер', subtitle: 'Планы и задачи', icon: '▤', route: '/planner' as const, tint: '#E8E9FF', accent: '#7779D9', tag: 'ОРГАНИЗУЙ' },
  { title: 'Викторина', subtitle: 'Тренируй знания', icon: '∑', route: '/quiz' as const, tint: '#E4F0FF', accent: '#648CCB', tag: 'ПРОВЕРЬ СЕБЯ' },
  { title: 'Таймер фокуса', subtitle: 'Время без отвлечений', icon: '◷', route: '/timer' as const, tint: '#E2F3F0', accent: '#55A69A', tag: 'СОСРЕДОТОЧЬСЯ' },
  { title: 'Достижения', subtitle: 'Твой личный рост', icon: '✧', route: '/achievements' as const, tint: '#F2E9FF', accent: '#9A75D1', tag: 'СОБИРАЙ УСПЕХИ' },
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
          <View style={styles.brandMark}>
            <Text style={styles.brandMarkText}>s</Text>
            <View style={styles.brandMarkDot} />
          </View>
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
            <Text style={[styles.themeIcon, { color: colors.accent }]}>{isDark ? '☀' : '☾'}</Text>
          </Pressable>
        </View>

        <View style={[styles.welcome, { backgroundColor: isDark ? '#292541' : '#E9ECFF' }]}>
          <View style={styles.welcomeCopy}>
            <View style={styles.eyebrowRow}>
              <View style={[styles.eyebrowDot, { backgroundColor: colors.accent }]} />
              <Text style={[styles.welcomeEyebrow, { color: colors.accent }]}>ТВОЙ НОВЫЙ ДЕНЬ</Text>
            </View>
            <Text style={[styles.welcomeTitle, { color: colors.text }]}>Учись в своём ритме</Text>
            <Text style={[styles.welcomeText, { color: colors.muted }]}>Небольшие шаги каждый день приводят к большим результатам.</Text>
            <Pressable
              onPress={() => router.push('/timer')}
              accessibilityRole="button"
              style={({ pressed }) => [styles.startButton, { backgroundColor: colors.accent, opacity: pressed ? 0.8 : 1 }]}
            >
              <Text style={styles.startButtonText}>Начать занятие</Text>
              <Text style={styles.startArrow}>↗</Text>
            </Pressable>
          </View>
          <View style={styles.illustration} accessibilityElementsHidden>
            <View style={[styles.illustrationOrb, { backgroundColor: isDark ? '#3B345D' : '#D7DCFF' }]} />
            <View style={[styles.bookBack, { backgroundColor: isDark ? '#A7A5E8' : '#A7A9E9' }]} />
            <View style={[styles.bookFront, { backgroundColor: isDark ? '#E8E9FF' : '#FFFFFF' }]}>
              <View style={[styles.bookSpine, { backgroundColor: '#777FD6' }]} />
              <View style={styles.bookLines}>
                <View style={[styles.bookLine, { width: 28 }]} />
                <View style={[styles.bookLine, { width: 35 }]} />
                <View style={[styles.bookLine, { width: 23 }]} />
              </View>
            </View>
            <View style={[styles.bookBase, { backgroundColor: '#7D83D9' }]} />
            <Text style={styles.illustrationStar}>✦</Text>
            <Text style={styles.illustrationSpark}>✧</Text>
          </View>
          <View style={[styles.heroCircle, styles.heroCircleOne, { borderColor: isDark ? '#514A75' : '#D3D7FF' }]} />
          <View style={[styles.heroCircle, styles.heroCircleTwo, { borderColor: isDark ? '#514A75' : '#D3D7FF' }]} />
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Твой прогресс</Text>
            <Text style={[styles.sectionSub, { color: colors.muted }]}>Каждое занятие имеет значение</Text>
          </View>
          <View style={[styles.progressBadge, { backgroundColor: colors.accent + '18' }]}>
            <Text style={[styles.progressBadgeText, { color: colors.accent }]}>LIVE</Text>
          </View>
        </View>
        <View style={styles.statsRow}>
          <StatCard icon="↗" value={String(stats.streak)} label="Дней подряд" color="#E58A69" colors={colors} />
          <StatCard icon="▣" value={String(stats.sessions)} label="Занятий" color="#7189D9" colors={colors} />
          <StatCard icon="✧" value={String(stats.record)} label="Рекорд, мин" color="#A17BD2" colors={colors} />
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Твоё пространство</Text>
            <Text style={[styles.sectionSub, { color: colors.muted }]}>Всё необходимое для учёбы</Text>
          </View>
          <Text style={[styles.sectionCount, { color: colors.muted }]}>04 РАЗДЕЛА</Text>
        </View>
        <View style={styles.grid}>
          {sections.map((item, index) => (
            <Pressable
              key={item.title}
              onPress={() => router.push(item.route)}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.featureCard,
                { backgroundColor: colors.surface, opacity: pressed ? 0.78 : 1 },
              ]}
            >
              <View style={styles.featureTop}>
                <View style={[styles.featureIconWrap, { backgroundColor: isDark ? item.accent + '22' : item.tint }]}>
                  <Text style={[styles.featureIcon, { color: item.accent }]}>{item.icon}</Text>
                </View>
                <Text style={[styles.featureIndex, { color: colors.muted }]}>0{index + 1}</Text>
              </View>
              <Text style={[styles.featureTitle, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.featureSubtitle, { color: colors.muted }]}>{item.subtitle}</Text>
              <View style={styles.featureBottom}>
                <Text style={[styles.featureTag, { color: item.accent }]}>{item.tag}</Text>
                <View style={[styles.featureArrowWrap, { backgroundColor: item.accent + '18' }]}>
                  <Text style={[styles.featureArrow, { color: item.accent }]}>↗</Text>
                </View>
              </View>
              <View style={[styles.featureAccent, { backgroundColor: item.accent }]} />
            </Pressable>
          ))}
        </View>

        <Pressable
          onPress={() => router.push('/settings')}
          accessibilityRole="button"
          style={({ pressed }) => [styles.settingsLink, { backgroundColor: colors.surface, opacity: pressed ? 0.75 : 1 }]}
        >
          <View style={[styles.settingsIconWrap, { backgroundColor: colors.accent + '18' }]}>
            <Text style={[styles.settingsIcon, { color: colors.accent }]}>⚙</Text>
          </View>
          <View style={styles.settingsCopy}>
            <Text style={[styles.settingsText, { color: colors.text }]}>Настроить приложение</Text>
            <Text style={[styles.settingsSub, { color: colors.muted }]}>Тема и параметры</Text>
          </View>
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
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  brandMark: { width: 40, height: 40, borderRadius: 14, backgroundColor: '#7D83D9', alignItems: 'center', justifyContent: 'center', marginRight: 10, overflow: 'hidden' },
  brandMarkText: { color: '#FFFFFF', fontSize: 25, fontWeight: '800', fontStyle: 'italic', marginTop: -2 },
  brandMarkDot: { position: 'absolute', width: 6, height: 6, borderRadius: 3, right: 8, top: 8, backgroundColor: '#DCE0FF' },
  brandCopy: { flex: 1 },
  brand: { fontSize: 19, lineHeight: 23, fontWeight: '800', letterSpacing: -0.5 },
  brandCaption: { fontSize: 8, fontWeight: '800', letterSpacing: 1.05, marginTop: 3 },
  themeButton: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  themeIcon: { fontSize: 22 },
  welcome: { borderRadius: 25, minHeight: 196, padding: 18, flexDirection: 'row', overflow: 'hidden', marginBottom: 25, position: 'relative' },
  welcomeCopy: { flex: 1, justifyContent: 'center', paddingRight: 0, zIndex: 2 },
  eyebrowRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 9 },
  eyebrowDot: { width: 6, height: 6, borderRadius: 3, marginRight: 6 },
  welcomeEyebrow: { fontSize: 9, fontWeight: '900', letterSpacing: 1.2 },
  welcomeTitle: { fontSize: 22, lineHeight: 27, fontWeight: '900', letterSpacing: -0.6, marginBottom: 7, maxWidth: 190 },
  welcomeText: { fontSize: 11, lineHeight: 16, maxWidth: 195, marginBottom: 14 },
  startButton: { minHeight: 37, paddingHorizontal: 13, borderRadius: 12, alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 10 },
  startButtonText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800' },
  startArrow: { color: '#FFFFFF', fontSize: 14, fontWeight: '800' },
  illustration: { width: 104, alignItems: 'center', justifyContent: 'center', zIndex: 1 },
  illustrationOrb: { position: 'absolute', width: 94, height: 94, borderRadius: 47, right: -3, top: 48 },
  bookBack: { position: 'absolute', width: 58, height: 72, borderRadius: 8, right: 12, top: 64, transform: [{ rotate: '9deg' }] },
  bookFront: { position: 'absolute', width: 55, height: 70, borderRadius: 7, right: 20, top: 58, flexDirection: 'row', overflow: 'hidden', transform: [{ rotate: '-7deg' }] },
  bookSpine: { width: 7, height: '100%' },
  bookLines: { flex: 1, paddingTop: 18, paddingLeft: 7, gap: 5 },
  bookLine: { height: 3, borderRadius: 3, backgroundColor: '#C5C8E9' },
  bookBase: { position: 'absolute', width: 70, height: 6, borderRadius: 4, right: 9, top: 132, transform: [{ rotate: '-4deg' }] },
  illustrationStar: { position: 'absolute', right: 7, top: 37, color: '#8B82DE', fontSize: 23 },
  illustrationSpark: { position: 'absolute', left: 5, bottom: 42, color: '#9D8BE6', fontSize: 19 },
  heroCircle: { position: 'absolute', borderWidth: 1, borderRadius: 999 },
  heroCircleOne: { width: 145, height: 145, right: -72, top: -78 },
  heroCircleTwo: { width: 88, height: 88, right: -40, bottom: -54 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 },
  sectionTitle: { fontSize: 17, fontWeight: '900', letterSpacing: -0.3 },
  sectionSub: { fontSize: 10, marginTop: 3 },
  progressBadge: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 5 },
  progressBadgeText: { fontSize: 8, fontWeight: '900', letterSpacing: 0.8 },
  sectionCount: { fontSize: 8, fontWeight: '800', letterSpacing: 0.8 },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 25 },
  statCard: { flex: 1, minHeight: 98, borderRadius: 17, padding: 10, alignItems: 'flex-start' },
  statIconWrap: { width: 25, height: 25, borderRadius: 9, alignItems: 'center', justifyContent: 'center', marginBottom: 5 },
  statIcon: { fontSize: 14, fontWeight: '800' },
  statValue: { fontSize: 21, lineHeight: 24, fontWeight: '900', fontVariant: ['tabular-nums'] },
  statLabel: { fontSize: 9, fontWeight: '600', marginTop: 2 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10, marginBottom: 17 },
  featureCard: { width: '48.5%', minHeight: 143, borderRadius: 19, padding: 12, overflow: 'hidden' },
  featureTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  featureIconWrap: { width: 35, height: 35, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  featureIcon: { fontSize: 20, fontWeight: '700' },
  featureIndex: { fontSize: 9, fontWeight: '800', letterSpacing: 0.7 },
  featureTitle: { fontSize: 13, lineHeight: 17, fontWeight: '900', marginBottom: 3 },
  featureSubtitle: { fontSize: 9, lineHeight: 13, minHeight: 14 },
  featureBottom: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 9 },
  featureTag: { fontSize: 7, fontWeight: '900', letterSpacing: 0.65 },
  featureArrowWrap: { width: 25, height: 25, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  featureArrow: { fontSize: 13, fontWeight: '800' },
  featureAccent: { position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, opacity: 0.75 },
  settingsLink: { minHeight: 58, borderRadius: 16, paddingHorizontal: 12, flexDirection: 'row', alignItems: 'center' },
  settingsIconWrap: { width: 34, height: 34, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginRight: 10 },
  settingsIcon: { fontSize: 17 },
  settingsCopy: { flex: 1 },
  settingsText: { fontSize: 11, fontWeight: '800' },
  settingsSub: { fontSize: 9, marginTop: 3 },
  settingsChevron: { fontSize: 22 },
  footer: { fontSize: 9, textAlign: 'center', marginTop: 17 },
});
