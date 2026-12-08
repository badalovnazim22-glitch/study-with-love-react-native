import { useEffect, useState } from 'react';
import { Alert, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { sqlite } from '@/database/client';
import { useAppTheme } from '@/theme/ThemeProvider';

type Note = { id: number; title: string; body: string; created_at: number };
export default function DiaryRoute() {
  const { colors } = useAppTheme();
  const [notes, setNotes] = useState<Note[]>([]);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(false);
  const load = () => {
    try {
      sqlite.execSync('CREATE TABLE IF NOT EXISTS diary_notes (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, body TEXT NOT NULL, created_at INTEGER NOT NULL)');
      setNotes(sqlite.getAllSync<Note>('SELECT id, title, body, created_at FROM diary_notes ORDER BY created_at DESC'));
      setError(false);
    } catch { setError(true); }
  };
  useEffect(() => { load(); }, []);
  const save = () => {
    const clean = title.trim();
    if (!clean || !body.trim()) { Alert.alert('Заполни запись', 'Добавь заголовок и текст заметки.'); return; }
    try {
      sqlite.runSync('INSERT INTO diary_notes (title, body, created_at) VALUES (?, ?, ?)', clean, body.trim(), Date.now());
      setTitle(''); setBody(''); setEditing(false); load();
    } catch { setError(true); }
  };
  const remove = (id: number) => Alert.alert('Удалить запись?', 'Эту заметку нельзя будет восстановить.', [
    { text: 'Отмена', style: 'cancel' },
    { text: 'Удалить', style: 'destructive', onPress: () => { try { sqlite.runSync('DELETE FROM diary_notes WHERE id = ?', id); load(); } catch { setError(true); } } },
  ]);
  return <SafeAreaView style={[s.safe, { backgroundColor: colors.background }]} edges={['top']}>
    <ScrollView contentContainerStyle={s.content} keyboardShouldPersistTaps="handled">
      <Text style={[s.eyebrow, { color: '#8872D6' }]}>ТВОИ МЫСЛИ И ИДЕИ</Text>
      <View style={s.heading}><View style={{ flex: 1 }}><Text style={[s.title, { color: colors.text }]}>Дневник</Text><Text style={[s.subtitle, { color: colors.muted }]}>Сохраняй важное по пути к своим целям.</Text></View><Pressable onPress={() => setEditing(v => !v)} style={[s.add, { backgroundColor: '#8872D6' }]}><Text style={s.addText}>{editing ? '×' : '+'}</Text></Pressable></View>
      {editing ? <View style={[s.editor, { backgroundColor: colors.surface }]}><TextInput value={title} onChangeText={setTitle} placeholder="Заголовок записи" placeholderTextColor={colors.muted} style={[s.input, { color: colors.text }]} maxLength={80}/><TextInput value={body} onChangeText={setBody} placeholder="О чём хочешь записать?" placeholderTextColor={colors.muted} multiline textAlignVertical="top" style={[s.bodyInput, { color: colors.text }]} maxLength={4000}/><Pressable onPress={save} style={[s.save, { backgroundColor: '#8872D6' }]}><Text style={s.saveText}>Сохранить запись</Text></Pressable></View> : null}
      {error ? <Text style={{ color: colors.muted, marginBottom: 12 }}>Не удалось загрузить записи. Попробуй ещё раз.</Text> : null}
      <Text style={[s.section, { color: colors.text }]}>Мои записи <Text style={{ color: colors.muted, fontWeight: '500' }}>{notes.length}</Text></Text>
      {notes.length === 0 ? <View style={[s.empty, { backgroundColor: colors.surface }]}><Text style={s.emptyIcon}>✎</Text><Text style={[s.emptyTitle, { color: colors.text }]}>Здесь пока пусто</Text><Text style={[s.emptyText, { color: colors.muted }]}>Создай первую запись, чтобы сохранить свои мысли.</Text></View> : notes.map(note => <View key={note.id} style={[s.note, { backgroundColor: colors.surface }]}><View style={s.noteTop}><Text style={[s.date, { color: '#8872D6' }]}>{new Date(note.created_at).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</Text><Pressable onPress={() => remove(note.id)} accessibilityLabel="Удалить запись"><Text style={[s.more, { color: colors.muted }]}>•••</Text></Pressable></View><Text style={[s.noteTitle, { color: colors.text }]}>{note.title}</Text><Text style={[s.noteBody, { color: colors.muted }]} numberOfLines={5}>{note.body}</Text></View>)}
    </ScrollView>
  </SafeAreaView>;
}
const s = StyleSheet.create({ safe:{flex:1},content:{padding:20,paddingBottom:34},eyebrow:{fontSize:10,fontWeight:'800',letterSpacing:1.2,marginBottom:8},heading:{flexDirection:'row',alignItems:'center',marginBottom:24},title:{fontSize:30,fontWeight:'800',letterSpacing:-.6},subtitle:{fontSize:13,lineHeight:19,marginTop:5},add:{width:44,height:44,borderRadius:15,alignItems:'center',justifyContent:'center'},addText:{color:'#FFF',fontSize:28,fontWeight:'400',marginTop:-2},section:{fontSize:17,fontWeight:'800',marginBottom:13},editor:{borderRadius:20,padding:15,marginBottom:22,gap:12},input:{fontSize:16,fontWeight:'700',paddingVertical:8},bodyInput:{minHeight:130,fontSize:14,lineHeight:21,paddingVertical:8},save:{height:46,borderRadius:14,alignItems:'center',justifyContent:'center'},saveText:{color:'#FFF',fontWeight:'800'},empty:{borderRadius:20,padding:24,alignItems:'center'},emptyIcon:{fontSize:30,color:'#8872D6',marginBottom:10},emptyTitle:{fontSize:16,fontWeight:'800',marginBottom:5},emptyText:{fontSize:12,textAlign:'center',lineHeight:18},note:{borderRadius:19,padding:16,marginBottom:12},noteTop:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginBottom:9},date:{fontSize:10,fontWeight:'800',letterSpacing:.3},more:{fontSize:15,letterSpacing:2},noteTitle:{fontSize:17,fontWeight:'800',marginBottom:7},noteBody:{fontSize:13,lineHeight:20}});
