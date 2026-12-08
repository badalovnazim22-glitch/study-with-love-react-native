import { useState } from 'react';
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { sqlite } from '@/database/client';
import { useAppTheme } from '@/theme/ThemeProvider';

type Subject = 'Математика' | 'Английский';
type Difficulty = 'Легко' | 'Средне' | 'Сложно';
type Question = { prompt: string; options: string[]; answer: string; hint: string };

const vocabulary: Record<Difficulty, Array<{ word: string; answer: string; wrong: string[] }>> = {
  Легко: [
    { word: 'Apple', answer: 'Яблоко', wrong: ['Груша', 'Слива', 'Персик'] },
    { word: 'Book', answer: 'Книга', wrong: ['Ручка', 'Стол', 'Окно'] },
    { word: 'Water', answer: 'Вода', wrong: ['Огонь', 'Воздух', 'Земля'] },
    { word: 'Sun', answer: 'Солнце', wrong: ['Луна', 'Звезда', 'Облако'] },
    { word: 'House', answer: 'Дом', wrong: ['Школа', 'Сад', 'Магазин'] },
  ],
  Средне: [
    { word: 'Journey', answer: 'Путешествие', wrong: ['Покупка', 'Встреча', 'Решение'] },
    { word: 'Thought', answer: 'Мысль', wrong: ['Звук', 'Рисунок', 'Движение'] },
    { word: 'Improve', answer: 'Улучшать', wrong: ['Забывать', 'Терять', 'Объяснять'] },
    { word: 'Although', answer: 'Хотя', wrong: ['Потому что', 'Поэтому', 'Если'] },
    { word: 'Reliable', answer: 'Надёжный', wrong: ['Опасный', 'Случайный', 'Шумный'] },
  ],
  Сложно: [
    { word: 'Nevertheless', answer: 'Тем не менее', wrong: ['В результате', 'Например', 'С другой стороны'] },
    { word: 'Accomplish', answer: 'Выполнять, достигать', wrong: ['Отказываться', 'Предполагать', 'Сравнивать'] },
    { word: 'Substantial', answer: 'Значительный', wrong: ['Незаметный', 'Временный', 'Обычный'] },
    { word: 'Reluctant', answer: 'Неохотный', wrong: ['Уверенный', 'Любопытный', 'Благодарный'] },
    { word: 'Inevitable', answer: 'Неизбежный', wrong: ['Невероятный', 'Независимый', 'Необычный'] },
  ],
};

function makeQuestion(subject: Subject, difficulty: Difficulty): Question {
  if (subject === 'Английский') {
    const list = vocabulary[difficulty];
    const entry = list[Math.floor(Math.random() * list.length)]!;
    const options = [...entry.wrong, entry.answer].sort(() => Math.random() - 0.5);
    return { prompt: `Что означает слово «${entry.word}»?`, options, answer: entry.answer, hint: entry.word };
  }
  const range = difficulty === 'Легко' ? 10 : difficulty === 'Средне' ? 30 : 75;
  const a = Math.floor(Math.random() * range) + 2;
  const b = Math.floor(Math.random() * range) + 2;
  const operation = difficulty === 'Легко' ? '+' : Math.random() > 0.5 ? '+' : '×';
  const result = operation === '+' ? a + b : a * b;
  const candidates = new Set<number>([result]);
  while (candidates.size < 4) {
    const offset = Math.floor(Math.random() * 9) - 4;
    candidates.add(Math.max(0, result + (offset === 0 ? 5 : offset)));
  }
  return { prompt: `${a} ${operation} ${b} = ?`, options: [...candidates].sort(() => Math.random() - 0.5).map(String), answer: String(result), hint: 'Вычисли и выбери правильный ответ.' };
}

export default function QuizRoute() {
  const { colors } = useAppTheme();
  const [subject, setSubject] = useState<Subject>('Математика');
  const [difficulty, setDifficulty] = useState<Difficulty>('Легко');
  const [question, setQuestion] = useState<Question>(() => makeQuestion('Математика', 'Легко'));
  const [selected, setSelected] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);

  const startQuestion = (nextSubject = subject, nextDifficulty = difficulty) => {
    setQuestion(makeQuestion(nextSubject, nextDifficulty));
    setSelected(null);
  };
  const changeSubject = (value: Subject) => {
    setSubject(value);
    setScore(0);
    setAnswered(0);
    startQuestion(value, difficulty);
  };
  const changeDifficulty = (value: Difficulty) => {
    setDifficulty(value);
    setScore(0);
    setAnswered(0);
    startQuestion(subject, value);
  };
  const choose = (option: string) => {
    if (selected !== null) return;
    setSelected(option);
    setAnswered((count) => count + 1);
    const correct = option === question.answer;
    if (correct) setScore((count) => count + 1);
    try {
      sqlite.runSync('INSERT INTO quiz_answers (subject, is_correct, answered_at) VALUES (?, ?, ?)', subject, correct ? 1 : 0, Date.now());
    } catch {
      // Keep the quiz usable if local statistics cannot be saved.
    }
  };
  const next = () => startQuestion();

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: colors.background }]}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.eyebrow, { color: colors.accent }]}>УЧИСЬ И ПРОКАЧИВАЙ НАВЫКИ</Text>
        <Text style={[styles.title, { color: colors.text }]}>Викторина</Text>
        <Text style={[styles.subtitle, { color: colors.muted }]}>Небольшие задания каждый день — большой результат со временем.</Text>

        <View style={styles.row}>
          {(['Математика', 'Английский'] as Subject[]).map((item) => (
            <Pressable key={item} onPress={() => changeSubject(item)} style={[styles.choice, { backgroundColor: subject === item ? colors.accent : colors.surface, borderColor: colors.border }]}>
              <Text style={[styles.choiceText, { color: subject === item ? '#FFFFFF' : colors.text }]}>{item === 'Математика' ? '∑  ' : '文  '}{item}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={[styles.label, { color: colors.text }]}>Уровень сложности</Text>
        <View style={styles.row}>
          {(['Легко', 'Средне', 'Сложно'] as Difficulty[]).map((item) => (
            <Pressable key={item} onPress={() => changeDifficulty(item)} style={[styles.level, { backgroundColor: difficulty === item ? colors.accent + '20' : colors.surface, borderColor: difficulty === item ? colors.accent : colors.border }]}>
              <Text style={[styles.levelText, { color: difficulty === item ? colors.accent : colors.muted }]}>{item}</Text>
            </Pressable>
          ))}
        </View>

        <View style={[styles.stats, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <View><Text style={[styles.statLabel, { color: colors.muted }]}>Правильные ответы</Text><Text style={[styles.statValue, { color: colors.text }]}>{score}</Text></View>
          <View style={styles.statDivider} />
          <View><Text style={[styles.statLabel, { color: colors.muted }]}>Всего вопросов</Text><Text style={[styles.statValue, { color: colors.text }]}>{answered}</Text></View>
          <View style={styles.statDivider} />
          <View><Text style={[styles.statLabel, { color: colors.muted }]}>Точность</Text><Text style={[styles.statValue, { color: colors.text }]}>{answered ? Math.round(score / answered * 100) : 0}%</Text></View>
        </View>

        <View style={[styles.questionCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.questionNumber, { color: colors.accent }]}>ВОПРОС {answered + 1}</Text>
          <Text style={[styles.prompt, { color: colors.text }]}>{question.prompt}</Text>
          <Text style={[styles.hint, { color: colors.muted }]}>{subject === 'Английский' ? 'Выбери перевод слова' : 'Выбери правильный результат'}</Text>
          {question.options.map((option, index) => {
            const correct = option === question.answer;
            const isSelected = selected === option;
            const backgroundColor = selected === null ? colors.background : correct ? '#DDF5E7' : isSelected ? '#FCE4E4' : colors.background;
            const textColor = selected !== null && (correct || isSelected) ? '#245B3A' : colors.text;
            return (
              <Pressable key={option} onPress={() => choose(option)} disabled={selected !== null} style={[styles.answer, { backgroundColor, borderColor: selected !== null && (correct || isSelected) ? (correct ? '#65B985' : '#E28A8A') : colors.border }]}>
                <Text style={[styles.answerLetter, { color: textColor }]}>{String.fromCharCode(65 + index)}</Text>
                <Text style={[styles.answerText, { color: textColor }]}>{option}</Text>
                {selected !== null && correct ? <Text style={styles.resultMark}>✓</Text> : null}
                {selected !== null && isSelected && !correct ? <Text style={styles.resultMark}>×</Text> : null}
              </Pressable>
            );
          })}
          {selected !== null ? (
            <View style={[styles.feedback, { backgroundColor: selected === question.answer ? '#E4F6EA' : '#FFF0E8' }]}>
              <Text style={[styles.feedbackText, { color: selected === question.answer ? '#286342' : '#8A4B2D' }]}>{selected === question.answer ? 'Отлично! Правильный ответ.' : `Пока не получилось. Верный ответ: ${question.answer}`}</Text>
            </View>
          ) : null}
          <Pressable onPress={next} disabled={selected === null} style={[styles.nextButton, { backgroundColor: colors.accent, opacity: selected === null ? 0.4 : 1 }]}>
            <Text style={styles.nextText}>Следующий вопрос  →</Text>
          </Pressable>
        </View>
        <Pressable onPress={() => { setScore(0); setAnswered(0); startQuestion(); }} style={styles.reset}>
          <Text style={[styles.resetText, { color: colors.muted }]}>Сбросить результат</Text>
        </Pressable>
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
  row: { flexDirection: 'row', gap: 9, marginBottom: 17 },
  choice: { flex: 1, minHeight: 48, borderWidth: 1, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  choiceText: { fontSize: 13, fontWeight: '700' },
  label: { fontSize: 14, fontWeight: '800', marginBottom: 10 },
  level: { flex: 1, minHeight: 39, borderWidth: 1, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  levelText: { fontSize: 12, fontWeight: '700' },
  stats: { borderWidth: 1, borderRadius: 18, padding: 15, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 },
  statLabel: { fontSize: 9, fontWeight: '600', marginBottom: 5 },
  statValue: { fontSize: 20, fontWeight: '800' },
  statDivider: { width: 1, height: 32, backgroundColor: '#E6DFF2' },
  questionCard: { borderWidth: 1, borderRadius: 22, padding: 17 },
  questionNumber: { fontSize: 10, fontWeight: '800', letterSpacing: 1, marginBottom: 13 },
  prompt: { fontSize: 21, lineHeight: 29, fontWeight: '800', marginBottom: 6 },
  hint: { fontSize: 12, marginBottom: 17 },
  answer: { minHeight: 51, borderWidth: 1, borderRadius: 14, paddingHorizontal: 12, marginBottom: 9, flexDirection: 'row', alignItems: 'center' },
  answerLetter: { fontSize: 12, fontWeight: '800', width: 25 },
  answerText: { flex: 1, fontSize: 13, fontWeight: '600' },
  resultMark: { fontSize: 19, fontWeight: '800', color: '#286342' },
  feedback: { borderRadius: 12, padding: 12, marginTop: 3, marginBottom: 12 },
  feedbackText: { fontSize: 12, fontWeight: '700', lineHeight: 18 },
  nextButton: { minHeight: 49, borderRadius: 15, alignItems: 'center', justifyContent: 'center', marginTop: 6 },
  nextText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
  reset: { alignItems: 'center', padding: 17 },
  resetText: { fontSize: 12, fontWeight: '600' },
});
