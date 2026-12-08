import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { sqlite } from '@/database/client';
import { useAppTheme } from '@/theme/ThemeProvider';

type Task = { id: number; title: string; done: boolean };
type StoredTask = { id: number; title: string; is_completed: number };

export default function PlannerRoute() {
  const { colors } = useAppTheme();
  const [title, setTitle] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loadError, setLoadError] = useState(false);
  const completed = useMemo(() => tasks.filter((task) => task.done).length, [tasks]);

  useEffect(() => {
    try {
      const rows = sqlite.getAllSync<StoredTask>(
        'SELECT id, title, is_completed FROM planner_tasks ORDER BY id DESC',
      );
      setTasks(rows.map((row) => ({ id: row.id, title: row.title, done: row.is_completed === 1 })));
    } catch {
      setLoadError(true);
    }
  }, []);

  const addTask = () => {
    const cleanTitle = title.trim();
    if (!cleanTitle) return;
    try {
      const result = sqlite.runSync('INSERT INTO planner_tasks (title, is_completed) VALUES (?, 0)', cleanTitle);
      setTasks((current) => [{ id: result.lastInsertRowId, title: cleanTitle, done: false }, ...current]);
      setTitle('');
      setLoadError(false);
    } catch {
      setLoadError(true);
    }
  };

  const toggleTask = (id: number) => {
    const task = tasks.find((item) => item.id === id);
    if (!task) return;
    const nextDone = !task.done;
    try {
      sqlite.runSync('UPDATE planner_tasks SET is_completed = ? WHERE id = ?', nextDone ? 1 : 0, id);
      setTasks((current) => current.map((item) => item.id === id ? { ...item, done: nextDone } : item));
    } catch {
      setLoadError(true);
    }
  };

  const removeTask = (id: number) => {
    try {
      sqlite.runSync('DELETE FROM planner_tasks WHERE id = ?', id);
      setTasks((current) => current.filter((task) => task.id !== id));
    } catch {
      setLoadError(true);
    }
  };

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={[styles.eyebrow, { color: colors.accent }]}>ТВОЯ ОРГАНИЗОВАННОСТЬ</Text>
        <Text style={[styles.title, { color: colors.text }]}>Планер</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Записывай задачи и отмечай выполненное. Один шаг за раз.</Text>

        {loadError ? <Text accessibilityRole="alert" style={[styles.error, { color: colors.muted }]}>Не удалось обратиться к локальной базе данных. Попробуй ещё раз.</Text> : null}

        <View style={[styles.summary, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View style={styles.summaryText}>
            <Text style={[styles.summaryLabel, { color: colors.muted }]}>Выполнено задач</Text>
            <Text style={[styles.summaryValue, { color: colors.text }]}>{completed}<Text style={[styles.summaryTotal, { color: colors.muted }]}> / {tasks.length}</Text></Text>
          </View>
          <View style={[styles.progressTrack, { backgroundColor: colors.border }]}>
            <View style={[styles.progressFill, { backgroundColor: colors.accent, width: tasks.length ? `${completed / tasks.length * 100}%` : '0%' }]} />
          </View>
        </View>

        <Text style={[styles.sectionTitle, { color: colors.text }]}>Новая задача</Text>
        <View style={[styles.inputCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <TextInput value={title} onChangeText={setTitle} onSubmitEditing={addTask} returnKeyType="done" placeholder="Например, повторить английские слова" placeholderTextColor={colors.muted} style={[styles.input, { color: colors.text }]} maxLength={100} accessibilityLabel="Название новой задачи" />
          <Pressable onPress={addTask} accessibilityRole="button" accessibilityLabel="Добавить задачу" style={({ pressed }) => [styles.addButton, { backgroundColor: colors.accent, opacity: pressed ? 0.75 : 1 }]}>
            <Text style={styles.addButtonText}>+</Text>
          </Pressable>
        </View>

        <View style={styles.listHeading}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Мои задачи</Text>
          <Text style={[styles.count, { color: colors.muted }]}>{tasks.length}</Text>
        </View>

        {tasks.length === 0 ? (
          <View style={[styles.empty, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={[styles.emptyTitle, { color: colors.text }]}>Пока задач нет</Text>
            <Text style={[styles.emptyText, { color: colors.muted }]}>Добавь первую задачу — она появится здесь.</Text>
          </View>
        ) : tasks.map((task) => (
          <View key={task.id} style={[styles.task, { backgroundColor: colors.surface, borderColor: colors.border }]}>
            <Pressable onPress={() => toggleTask(task.id)} accessibilityRole="checkbox" accessibilityState={{ checked: task.done }} style={[styles.check, { borderColor: task.done ? colors.accent : colors.muted, backgroundColor: task.done ? colors.accent : 'transparent' }]}>
              {task.done ? <Text style={styles.checkmark}>✓</Text> : null}
            </Pressable>
            <Text style={[styles.taskTitle, { color: task.done ? colors.muted : colors.text, textDecorationLine: task.done ? 'line-through' : 'none' }]}>{task.title}</Text>
            <Pressable onPress={() => removeTask(task.id)} accessibilityRole="button" accessibilityLabel={`Удалить задачу: ${task.title}`} hitSlop={10} style={styles.remove}>
              <Text style={[styles.removeText, { color: colors.muted }]}>×</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { padding: 20, paddingBottom: 36 },
  eyebrow: { fontSize: 10, fontWeight: '800', letterSpacing: 1.2, marginBottom: 7 },
  title: { fontSize: 30, fontWeight: '800', marginBottom: 7 },
  subtitle: { fontSize: 14, lineHeight: 21, marginBottom: 22 },
  error: { fontSize: 12, marginBottom: 12 },
  summary: { borderWidth: 1, borderRadius: 21, padding: 17, marginBottom: 26 },
  summaryText: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 13 },
  summaryLabel: { fontSize: 12, fontWeight: '600' },
  summaryValue: { fontSize: 22, fontWeight: '800' },
  summaryTotal: { fontSize: 14, fontWeight: '600' },
  progressTrack: { height: 8, borderRadius: 8, overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 8 },
  sectionTitle: { fontSize: 17, fontWeight: '800' },
  inputCard: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 18, padding: 7, marginTop: 12, marginBottom: 25 },
  input: { flex: 1, minHeight: 46, paddingHorizontal: 11, fontSize: 13 },
  addButton: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  addButtonText: { color: '#FFFFFF', fontSize: 27, lineHeight: 30, fontWeight: '500' },
  listHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 },
  count: { fontSize: 12, fontWeight: '700' },
  empty: { borderWidth: 1, borderRadius: 20, padding: 25, alignItems: 'center' },
  emptyIcon: { fontSize: 30, marginBottom: 10 },
  emptyTitle: { fontSize: 15, fontWeight: '800', marginBottom: 5 },
  emptyText: { fontSize: 12, textAlign: 'center', lineHeight: 18 },
  task: { minHeight: 66, borderWidth: 1, borderRadius: 17, paddingHorizontal: 13, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', marginBottom: 9 },
  check: { width: 23, height: 23, borderWidth: 1.5, borderRadius: 8, alignItems: 'center', justifyContent: 'center', marginRight: 11 },
  checkmark: { color: '#FFFFFF', fontSize: 15, fontWeight: '800', lineHeight: 18 },
  taskTitle: { flex: 1, fontSize: 13, fontWeight: '600', lineHeight: 19 },
  remove: { width: 28, height: 32, alignItems: 'center', justifyContent: 'center', marginLeft: 7 },
  removeText: { fontSize: 24, lineHeight: 27 },
});
