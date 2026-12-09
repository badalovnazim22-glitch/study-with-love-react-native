import { useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { sqlite } from '@/database/client';
import { useAppTheme } from '@/theme/ThemeProvider';
import { StudioCard, StudioHeader, StudioIcon, StudioProgress, StudioScreen, StudioSection } from '@/components/StudioUI';

type Task = { id: number; title: string; done: boolean };
type StoredTask = { id: number; title: string; is_completed: number };
type Filter = 'Все' | 'В работе' | 'Готово';

export default function LessonsRoute() {
  const { colors } = useAppTheme();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState<Filter>('Все');
  const [error, setError] = useState(false);

  const load = () => {
    try {
      const rows = sqlite.getAllSync<StoredTask>('SELECT id,title,is_completed FROM planner_tasks ORDER BY id DESC');
      setTasks(rows.map(row => ({ id: row.id, title: row.title, done: row.is_completed === 1 })));
      setError(false);
    } catch { setError(true); }
  };

  useEffect(() => { load(); }, []);

  const completed = tasks.filter(task => task.done).length;
  const active = tasks.length - completed;
  const progress = tasks.length ? Math.round(completed / tasks.length * 100) : 0;
  const visible = useMemo(() => tasks.filter(task => filter === 'Все' || (filter === 'Готово' ? task.done : !task.done)), [tasks, filter]);

  const addTask = () => {
    const value = title.trim();
    if (!value) return;
    try {
      const result = sqlite.runSync('INSERT INTO planner_tasks (title,is_completed) VALUES (?,0)', value);
      setTasks(current => [{ id: result.lastInsertRowId, title: value, done: false }, ...current]);
      setTitle('');
      setError(false);
    } catch { setError(true); }
  };

  const toggleTask = (task: Task) => {
    try {
      sqlite.runSync('UPDATE planner_tasks SET is_completed=? WHERE id=?', task.done ? 0 : 1, task.id);
      setTasks(current => current.map(item => item.id === task.id ? { ...item, done: !item.done } : item));
    } catch { setError(true); }
  };

  const deleteTask = (id: number) => {
    try {
      sqlite.runSync('DELETE FROM planner_tasks WHERE id=?', id);
      setTasks(current => current.filter(item => item.id !== id));
    } catch { setError(true); }
  };

  return (
    <StudioScreen>
      <StudioHeader eyebrow="ТВОЙ ПЛАН ОБУЧЕНИЯ" title="Уроки" subtitle="Двигайся последовательно — один небольшой шаг за другим." />
      <StudioCard style={styles.progressCard}>
        <View style={styles.progressHeader}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.overline, { color: colors.muted }]}>ОБЩИЙ ПРОГРЕСС</Text>
            <Text style={[styles.progressValue, { color: colors.text }]}>{progress}<Text style={[styles.percent, { color: colors.muted }]}>%</Text></Text>
          </View>
          <View style={[styles.progressOrb, { backgroundColor: colors.accent + '18' }]}>
            <Text style={{ color: colors.accent, fontSize: 25, fontWeight: '800' }}>↗</Text>
          </View>
        </View>
        <StudioProgress value={progress} />
        <View style={styles.metrics}>
          <Metric label="Всего задач" value={String(tasks.length)} />
          <Metric label="В процессе" value={String(active)} />
          <Metric label="Завершено" value={String(completed)} />
        </View>
      </StudioCard>

      <StudioSection title="Добавить в план" />
      <View style={[styles.addCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <TextInput
          value={title}
          onChangeText={setTitle}
          onSubmitEditing={addTask}
          returnKeyType="done"
          placeholder="Например, повторить новую тему"
          placeholderTextColor={colors.muted}
          style={[styles.input, { color: colors.text }]}
          accessibilityLabel="Название учебной задачи"
        />
        <Pressable onPress={addTask} accessibilityRole="button" accessibilityLabel="Добавить задачу" style={[styles.addButton, { backgroundColor: colors.accent }]}>
          <Text style={styles.addButtonText}>＋</Text>
        </Pressable>
      </View>

      <StudioSection title="Твои задачи" action={String(visible.length)} />
      <View style={styles.filters}>
        {(['Все', 'В работе', 'Готово'] as Filter[]).map(item => {
          const selected = filter === item;
          return (
            <Pressable key={item} onPress={() => setFilter(item)} style={[styles.filter, { backgroundColor: selected ? colors.accent + '18' : colors.surface, borderColor: selected ? colors.accent : colors.border }]}>
              <Text style={{ color: selected ? colors.accent : colors.muted, fontSize: 11, fontWeight: '800' }}>{item}</Text>
            </Pressable>
          );
        })}
      </View>

      {error ? <Text style={[styles.error, { color: colors.muted }]}>Не удалось обновить список. Попробуй ещё раз.</Text> : null}
      {visible.length === 0 ? (
        <StudioCard style={styles.empty}>
          <StudioIcon symbol={filter === 'Готово' ? '✓' : '✧'} />
          <Text style={[styles.emptyTitle, { color: colors.text }]}>{filter === 'Готово' ? 'Пока нет завершённых задач' : filter === 'В работе' ? 'Всё выполнено' : 'План пока пуст'}</Text>
          <Text style={[styles.emptyCopy, { color: colors.muted }]}>{filter === 'Все' ? 'Добавь первую задачу выше — и начни с малого.' : 'Здесь появятся задачи, когда список обновится.'}</Text>
        </StudioCard>
      ) : visible.map(task => (
        <View key={task.id} style={[styles.task, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Pressable onPress={() => toggleTask(task)} accessibilityRole="checkbox" accessibilityState={{ checked: task.done }} style={[styles.check, { backgroundColor: task.done ? colors.accent : 'transparent', borderColor: task.done ? colors.accent : colors.border }]}>
            {task.done ? <Text style={styles.checkMark}>✓</Text> : null}
          </Pressable>
          <Text style={[styles.taskTitle, { color: task.done ? colors.muted : colors.text, textDecorationLine: task.done ? 'line-through' : 'none' }]}>{task.title}</Text>
          <Pressable onPress={() => deleteTask(task.id)} hitSlop={10} accessibilityRole="button" accessibilityLabel="Удалить задачу">
            <Text style={[styles.delete, { color: colors.muted }]}>×</Text>
          </Pressable>
        </View>
      ))}
      <Text style={[styles.footer, { color: colors.muted }]}>Не нужно делать всё сразу. Важна регулярность.</Text>
    </StudioScreen>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  const { colors } = useAppTheme();
  return <View style={{ flex: 1 }}><Text style={{ color: colors.text, fontSize: 17, fontWeight: '900' }}>{value}</Text><Text style={{ color: colors.muted, fontSize: 9, marginTop: 3 }}>{label}</Text></View>;
}

const styles = StyleSheet.create({
  progressCard: { padding: 18 },
  progressHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 17 },
  overline: { fontSize: 8, fontWeight: '900', letterSpacing: 1.2 },
  progressValue: { fontSize: 37, fontWeight: '900', letterSpacing: -1.5, marginTop: 3 },
  percent: { fontSize: 17, fontWeight: '700' },
  progressOrb: { width: 55, height: 55, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  metrics: { flexDirection: 'row', marginTop: 17, paddingTop: 14, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: '#B9B1CC55' },
  addCard: { minHeight: 60, borderRadius: 18, borderWidth: 1, padding: 8, flexDirection: 'row', alignItems: 'center' },
  input: { flex: 1, fontSize: 12, paddingHorizontal: 10, minHeight: 42 },
  addButton: { width: 44, height: 44, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  addButtonText: { color: '#FFF', fontSize: 24, fontWeight: '500', marginTop: -2 },
  filters: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  filter: { flex: 1, height: 39, borderRadius: 13, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  task: { minHeight: 65, borderRadius: 17, borderWidth: 1, paddingHorizontal: 13, flexDirection: 'row', alignItems: 'center', gap: 11, marginBottom: 9 },
  check: { width: 25, height: 25, borderWidth: 1.5, borderRadius: 9, alignItems: 'center', justifyContent: 'center' },
  checkMark: { color: '#FFF', fontSize: 14, fontWeight: '900' },
  taskTitle: { flex: 1, fontSize: 12, lineHeight: 18, fontWeight: '700' },
  delete: { fontSize: 23, paddingHorizontal: 3 },
  empty: { alignItems: 'center', padding: 26 },
  emptyTitle: { fontSize: 14, fontWeight: '900', marginTop: 12 },
  emptyCopy: { fontSize: 11, lineHeight: 17, textAlign: 'center', marginTop: 5, maxWidth: 230 },
  error: { fontSize: 11, marginBottom: 10 },
  footer: { textAlign: 'center', fontSize: 9, marginTop: 13 },
});
