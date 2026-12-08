import { useEffect, useState } from 'react';
import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { sqlite } from '@/database/client';
import { useAppTheme } from '@/theme/ThemeProvider';

const PRESETS = [15, 25, 45, 60];
export default function TimerRoute() {
  const { colors } = useAppTheme();
  const [minutes, setMinutes] = useState(25);
  const [remaining, setRemaining] = useState(1500);
  const [running, setRunning] = useState(false);
  const [sessionStarted, setSessionStarted] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => setRemaining(current => {
      if (current <= 1) {
        clearInterval(interval);
        setRunning(false);
        if (!saved) {
          try { sqlite.runSync('INSERT INTO study_sessions (subject, duration_seconds, completed_at) VALUES (?, ?, ?)', 'Фокус', minutes * 60, Date.now()); } catch {}
          setSaved(true);
        }
        return 0;
      }
      return current - 1;
    }), 1000);
    return () => clearInterval(interval);
  }, [running, minutes, saved]);

  const reset = (value = minutes) => { setRunning(false); setMinutes(value); setRemaining(value * 60); setSessionStarted(null); setSaved(false); };
  const toggle = () => {
    if (remaining === 0) { reset(); setSessionStarted(Date.now()); setRunning(true); return; }
    if (!running && sessionStarted === null) setSessionStarted(Date.now());
    setRunning(value => !value);
  };
  const time = String(Math.floor(remaining / 60)).padStart(2, '0') + ':' + String(remaining % 60).padStart(2, '0');

  return <SafeAreaView style={[s.safe, { backgroundColor: colors.background }]}><View style={s.content}>
    <Text style={[s.eyebrow, { color: colors.accent }]}>ВРЕМЯ ДЛЯ СЕБЯ</Text>
    <Text style={[s.title, { color: colors.text }]}>Таймер фокуса</Text>
    <Text style={[s.subtitle, { color: colors.muted }]}>Выбери одну задачу и посвяти ей время без отвлечений.</Text>
    <View style={[s.card, { backgroundColor: colors.surface, borderColor: colors.border }]}>
      <View style={[s.ring, { borderColor: colors.accent }]}><Text style={[s.time, { color: colors.text }]}>{time}</Text><Text style={[s.caption, { color: colors.muted }]}>{remaining === 0 ? 'ЗАНЯТИЕ ЗАВЕРШЕНО' : running ? 'ИДЁТ ЗАНЯТИЕ' : 'ГОТОВ К СТАРТУ'}</Text></View>
      <View style={s.actions}><Pressable onPress={toggle} style={[s.primary, { backgroundColor: colors.accent }]}><Text style={s.primaryText}>{remaining === 0 ? 'Начать снова' : running ? 'Пауза' : 'Начать занятие'}</Text></Pressable><Pressable onPress={() => reset()} style={[s.secondary, { borderColor: colors.border }]}><Text style={{ color: colors.text, fontWeight: '700' }}>Сбросить</Text></Pressable></View>
    </View>
    <Text style={[s.section, { color: colors.text }]}>Длительность занятия</Text>
    <View style={s.presets}>{PRESETS.map(value => <Pressable key={value} disabled={running} onPress={() => reset(value)} style={[s.preset, { backgroundColor: minutes === value ? colors.accent + '20' : colors.surface, borderColor: minutes === value ? colors.accent : colors.border }]}><Text style={{ color: minutes === value ? colors.accent : colors.text, fontWeight: '800', fontSize: 12 }}>{value} мин</Text></Pressable>)}</View>
    <View style={[s.tip, { backgroundColor: colors.surface, borderColor: colors.border }]}><Text style={[s.tipTitle, { color: colors.text }]}>Небольшой совет ✨</Text><Text style={[s.tipText, { color: colors.muted }]}>Завершённые занятия автоматически сохраняются в статистике.</Text></View>
  </View></SafeAreaView>;
}
const s = StyleSheet.create({
 safe:{flex:1},content:{padding:20,flex:1},eyebrow:{fontSize:10,fontWeight:'800',letterSpacing:1.2,marginBottom:7},title:{fontSize:30,fontWeight:'800',marginBottom:7},subtitle:{fontSize:14,lineHeight:21,marginBottom:22},
 card:{borderWidth:1,borderRadius:25,padding:20,alignItems:'center',marginBottom:25},ring:{width:230,height:230,borderRadius:115,borderWidth:8,alignItems:'center',justifyContent:'center',marginVertical:12},time:{fontSize:48,fontWeight:'800',fontVariant:['tabular-nums']},caption:{fontSize:9,fontWeight:'800',letterSpacing:1.2,marginTop:8},
 actions:{flexDirection:'row',gap:10,width:'100%',marginTop:22},primary:{flex:1,minHeight:50,borderRadius:15,alignItems:'center',justifyContent:'center'},primaryText:{color:'#FFFFFF',fontSize:13,fontWeight:'800'},secondary:{minWidth:95,minHeight:50,borderWidth:1,borderRadius:15,alignItems:'center',justifyContent:'center'},
 section:{fontSize:17,fontWeight:'800',marginBottom:12},presets:{flexDirection:'row',gap:8,marginBottom:22},preset:{flex:1,minHeight:43,borderWidth:1,borderRadius:13,alignItems:'center',justifyContent:'center'},tip:{borderWidth:1,borderRadius:18,padding:15},tipTitle:{fontSize:13,fontWeight:'800',marginBottom:5},tipText:{fontSize:12,lineHeight:18}
});