import { useCallback, useEffect, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { sqlite } from '@/database/client';
import { useAppTheme } from '@/theme/ThemeProvider';

type Stats = { answers: number; correct: number; tasks: number; completedTasks: number; sessions: number };
const emptyStats: Stats = { answers: 0, correct: 0, tasks: 0, completedTasks: 0, sessions: 0 };

export default function AchievementsRoute() {
  const { colors } = useAppTheme();
  const [stats, setStats] = useState<Stats>(emptyStats);
  const [error, setError] = useState(false);
  const loadStats = useCallback(() => {
    try {
      const quiz = sqlite.getFirstSync<{ answers: number; correct: number }>('SELECT COUNT(*) AS answers, COALESCE(SUM(is_correct), 0) AS correct FROM quiz_answers');
      const tasks = sqlite.getFirstSync<{ total: number; completed: number }>('SELECT COUNT(*) AS total, COALESCE(SUM(is_completed), 0) AS completed FROM planner_tasks');
      const sessions = sqlite.getFirstSync<{ total: number }>('SELECT COUNT(*) AS total FROM study_sessions');
      setStats({ answers: quiz?.answers ?? 0, correct: quiz?.correct ?? 0, tasks: tasks?.total ?? 0, completedTasks: tasks?.completed ?? 0, sessions: sessions?.total ?? 0 });
      setError(false);
    } catch { setError(true); }
  }, []);
  useEffect(() => { loadStats(); }, [loadStats]);
  const accuracy = stats.answers ? Math.round(stats.correct / stats.answers * 100) : 0;
  const items = [
    { icon: '🌱', title: 'Первый шаг', description: 'Ответь на первый вопрос викторины.', progress: Math.min(stats.answers, 1), target: 1 },
    { icon: '🧠', title: 'Острый ум', description: 'Дай 10 правильных ответов.', progress: Math.min(stats.correct, 10), target: 10 },
    { icon: '📚', title: 'Список дел', description: 'Добавь 5 задач в планер.', progress: Math.min(stats.tasks, 5), target: 5 },
    { icon: '✨', title: 'Всё под контролем', description: 'Выполни 5 задач.', progress: Math.min(stats.completedTasks, 5), target: 5 },
    { icon: '⏱️', title: 'Время учиться', description: 'Заверши первое занятие.', progress: Math.min(stats.sessions, 1), target: 1 },
  ];
  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.eyebrow, { color: colors.accent }]}>ТВОИ УСПЕХИ</Text>
        <Text style={[styles.title, { color: colors.text }]}>Достижения</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Каждый маленький шаг приближает к большой цели.</Text>
        {error ? <Text style={[styles.error, { color: colors.muted }]}>Не удалось загрузить статистику. Проверь локальную базу данных.</Text> : null}
        <View style={[styles.overview, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.metric}><Text style={[styles.metricValue, { color: colors.text }]}>{stats.correct}</Text><Text style={[styles.metricLabel, { color: colors.muted }]}>Верных ответов</Text></View>
          <View style={styles.metric}><Text style={[styles.metricValue, { color: colors.text }]}>{accuracy}%</Text><Text style={[styles.metricLabel, { color: colors.muted }]}>Точность</Text></View>
          <View style={styles.metric}><Text style={[styles.metricValue, { color: colors.text }]}>{stats.completedTasks}/{stats.tasks}</Text><Text style={[styles.metricLabel, { color: colors.muted }]}>Задач выполнено</Text></View>
        </View>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Коллекция наград</Text>
        {items.map((item) => {
          const unlocked = item.progress >= item.target;
          return <View key={item.title} style={[styles.achievement, { backgroundColor: colors.surface, borderColor: unlocked ? colors.accent : colors.border }]}>
            <View style={[styles.iconWrap, { backgroundColor: unlocked ? colors.accent + '20' : colors.background }]}><Text style={styles.icon}>{item.icon}</Text></View>
            <View style={styles.body}>
              <View style={styles.titleRow}><Text style={[styles.achievementTitle, { color: colors.text }]}>{item.title}</Text><Text style={[styles.status, { color: unlocked ? colors.accent : colors.muted }]}>{unlocked ? 'Получено' : 'В процессе'}</Text></View>
              <Text style={[styles.description, { color: colors.muted }]}>{item.description}</Text>
              <View style={[styles.track, { backgroundColor: colors.border }]}><View style={[styles.fill, { backgroundColor: colors.accent, width: (item.progress / item.target * 100) + '%' }]} /></View>
              <Text style={[styles.progressText, { color: colors.muted }]}>{item.progress} / {item.target}</Text>
            </View>
          </View>;
        })}
      </ScrollView>
    </SafeAreaView>
  );
}
const styles = StyleSheet.create({
  safe: { flex: 1 }, content: { padding: 20, paddingBottom: 36 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 7 },
  title: { fontSize: 30, fontWeight: '800', marginBottom: 7 },
  subtitle: { fontSize: 14, lineHeight: 21, marginBottom: 22 }, error: { fontSize: 12, marginBottom: 12 },
  overview: { flexDirection: 'row', borderWidth: 1, borderRadius: 20, padding: 15, marginBottom: 27 },
  metric: { flex: 1, alignItems: 'center' }, metricValue: { fontSize: 21, fontWeight: '800', marginBottom: 4 },
  metricLabel: { fontSize: 9, fontWeight: '600', textAlign: 'center' },
  sectionTitle: { fontSize: 17, fontWeight: '800', marginBottom: 13 },
  achievement: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 18, padding: 13, marginBottom: 10 },
  iconWrap: { width: 48, height: 48, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  icon: { fontSize: 24 }, body: { flex: 1 }, titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 5 },
  achievementTitle: { fontSize: 13, fontWeight: '800', flex: 1 }, status: { fontSize: 9, fontWeight: '700' },
  description: { fontSize: 11, lineHeight: 16, marginTop: 4, marginBottom: 8 },
  track: { height: 6, borderRadius: 6, overflow: 'hidden' }, fill: { height: 6, borderRadius: 6 },
  progressText: { fontSize: 9, textAlign: 'right', marginTop: 4 },
});