import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect, useRouter } from 'expo-router';
import { sqlite } from '@/database/client';
import { useAppTheme } from '@/theme/ThemeProvider';

type Stats = { streak: number; sessions: number; record: number };
const empty: Stats = { streak: 0, sessions: 0, record: 0 };
const sections = [
  { title: 'Уроки', subtitle: 'План и задачи на день', icon: '▤', route: '/lessons' as const, tint: '#E8E9FF', accent: '#7779D9', tag: 'ОРГАНИЗУЙ' },
  { title: 'Викторина', subtitle: 'Тренируй знания', icon: '∑', route: '/quiz' as const, tint: '#E4F0FF', accent: '#648CCB', tag: 'ПРОВЕРЬ СЕБЯ' },
  { title: 'Дневник', subtitle: 'Мысли и заметки', icon: '✎', route: '/diary' as const, tint: '#F2E9FF', accent: '#9A75D1', tag: 'СОХРАНЯЙ ИДЕИ' },
  { title: 'Таймер', subtitle: 'Время для фокуса', icon: '◷', route: '/timer' as const, tint: '#E5F1F0', accent: '#5C9D93', tag: 'СОСРЕДОТОЧЬСЯ' },
  { title: 'Достижения', subtitle: 'Твой личный рост', icon: '✧', route: '/achievements' as const, tint: '#E2F3F0', accent: '#55A69A', tag: 'СОБИРАЙ УСПЕХИ' },
];

export function HomeScreen() {
  const { colors, isDark, toggleTheme } = useAppTheme();
  const router = useRouter();
  const [stats, setStats] = useState<Stats>(empty);
  useFocusEffect(useCallback(() => {
    try {
      const sessions = sqlite.getAllSync<{ completed_at: number; duration_seconds: number }>('SELECT completed_at, duration_seconds FROM study_sessions ORDER BY completed_at DESC');
      const days = new Set(sessions.map(item => { const d = new Date(item.completed_at); return [d.getFullYear(), d.getMonth(), d.getDate()].join('-'); }));
      const cursor = new Date(); cursor.setHours(0, 0, 0, 0);
      const today = [cursor.getFullYear(), cursor.getMonth(), cursor.getDate()].join('-');
      if (!days.has(today)) cursor.setDate(cursor.getDate() - 1);
      let streak = 0;
      while (days.has([cursor.getFullYear(), cursor.getMonth(), cursor.getDate()].join('-'))) { streak++; cursor.setDate(cursor.getDate() - 1); }
      setStats({ streak, sessions: sessions.length, record: sessions.reduce((m, x) => Math.max(m, Math.round(x.duration_seconds / 60)), 0) });
    } catch { setStats(empty); }
  }, []));
  return (
    <SafeAreaView style={[s.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>
        <View style={s.header}>
          <View style={s.mark}><Text style={s.markText}>s</Text><View style={s.markDot}/></View>
          <View style={{ flex: 1 }}><Text style={[s.brand, { color: colors.text }]}>Study with Love</Text><Text style={[s.caption, { color: colors.muted }]}>ТВОЁ ПРОСТРАНСТВО ДЛЯ РОСТА</Text></View>
          <Pressable onPress={toggleTheme} accessibilityRole="button" accessibilityLabel="Переключить тему" style={[s.theme, { backgroundColor: colors.surface }]}><Text style={{ color: colors.accent, fontSize: 21 }}>{isDark ? '☀' : '☾'}</Text></Pressable>
        </View>
        <View style={[s.hero, { backgroundColor: isDark ? '#292541' : '#E9ECFF' }]}>
          <View style={s.heroCopy}>
            <Text style={[s.eyebrow, { color: colors.accent }]}>ТВОЙ НОВЫЙ ДЕНЬ</Text>
            <Text style={[s.heroTitle, { color: colors.text }]}>Учись в своём ритме</Text>
            <Text style={[s.heroText, { color: colors.muted }]}>Небольшие шаги каждый день приводят к большим результатам.</Text>
            <Pressable onPress={() => router.push('/timer')} style={[s.start, { backgroundColor: colors.accent }]}><Text style={s.startText}>Начать занятие</Text><Text style={s.startArrow}>↗</Text></Pressable>
          </View>
          <View style={s.art} accessibilityElementsHidden>
            <View style={[s.orb, { backgroundColor: isDark ? '#3B345D' : '#D7DCFF' }]}/>
            <View style={s.bookBack}/>
            <View style={s.book}><View style={s.spine}/><View style={s.lines}><View style={[s.line,{width:28}]}/><View style={[s.line,{width:35}]}/><View style={[s.line,{width:23}]}/></View></View>
            <Text style={s.star}>✦</Text><Text style={s.spark}>✧</Text>
          </View>
        </View>
        <View style={s.sectionHead}><View><Text style={[s.sectionTitle,{color:colors.text}]}>Твой прогресс</Text><Text style={[s.sectionSub,{color:colors.muted}]}>Каждое занятие имеет значение</Text></View><View style={[s.live,{backgroundColor:colors.accent+'18'}]}><Text style={[s.liveText,{color:colors.accent}]}>LIVE</Text></View></View>
        <View style={s.stats}>
          <Stat icon="↗" value={String(stats.streak)} label="Дней подряд" tint="#E58A69" colors={colors}/>
          <Stat icon="▣" value={String(stats.sessions)} label="Занятий" tint="#7189D9" colors={colors}/>
          <Stat icon="✧" value={String(stats.record)} label="Рекорд, мин" tint="#A17BD2" colors={colors}/>
        </View>
        <View style={s.sectionHead}><View><Text style={[s.sectionTitle,{color:colors.text}]}>Твоё пространство</Text><Text style={[s.sectionSub,{color:colors.muted}]}>Всё необходимое для учёбы</Text></View><Text style={[s.count,{color:colors.muted}]}>05 РАЗДЕЛОВ</Text></View>
        <View style={s.grid}>{sections.map((item,index)=><Pressable key={item.title} onPress={()=>router.push(item.route)} style={({pressed})=>[s.tile,{backgroundColor:colors.surface,opacity:pressed?.78:1}]}>
          <View style={s.tileTop}><View style={[s.tileIcon,{backgroundColor:isDark?item.accent+'22':item.tint}]}><Text style={[s.tileGlyph,{color:item.accent}]}>{item.icon}</Text></View><Text style={[s.tileIndex,{color:colors.muted}]}>0{index+1}</Text></View>
          <Text style={[s.tileTitle,{color:colors.text}]}>{item.title}</Text><Text style={[s.tileSub,{color:colors.muted}]}>{item.subtitle}</Text>
          <View style={s.tileBottom}><Text style={[s.tileTag,{color:item.accent}]}>{item.tag}</Text><Text style={[s.tileArrow,{color:item.accent}]}>↗</Text></View>
        </Pressable>)}</View>
        <Pressable onPress={()=>router.push('/settings')} style={[s.settings,{backgroundColor:colors.surface}]}><Text style={[s.settingsIcon,{color:colors.accent}]}>⚙</Text><View style={{flex:1}}><Text style={[s.settingsTitle,{color:colors.text}]}>Настроить приложение</Text><Text style={[s.settingsSub,{color:colors.muted}]}>Тема и параметры</Text></View><Text style={{color:colors.muted,fontSize:22}}>›</Text></Pressable>
        <Pressable onPress={()=>router.push('/timer')} style={s.timerLink}><Text style={[s.timerText,{color:colors.accent}]}>Открыть таймер фокуса  →</Text></Pressable>
        <Text style={[s.footer,{color:colors.muted}]}>С заботой о твоём развитии · Study with Love</Text>
      </ScrollView>
    </SafeAreaView>
  );
}
function Stat({icon,value,label,tint,colors}:{icon:string;value:string;label:string;tint:string;colors:{surface:string;text:string;muted:string}}){
 return <View style={[s.stat,{backgroundColor:colors.surface}]}><View style={[s.statIcon,{backgroundColor:tint+'18'}]}><Text style={{color:tint,fontSize:14,fontWeight:'800'}}>{icon}</Text></View><Text style={[s.statValue,{color:colors.text}]}>{value}</Text><Text style={[s.statLabel,{color:colors.muted}]}>{label}</Text></View>;
}
const s=StyleSheet.create({
 safe:{flex:1},content:{paddingHorizontal:18,paddingTop:10,paddingBottom:30},header:{flexDirection:'row',alignItems:'center',marginBottom:18},mark:{width:40,height:40,borderRadius:14,backgroundColor:'#7D83D9',alignItems:'center',justifyContent:'center',marginRight:10,overflow:'hidden'},markText:{color:'#FFF',fontSize:25,fontWeight:'900',fontStyle:'italic'},markDot:{position:'absolute',width:6,height:6,borderRadius:3,right:8,top:8,backgroundColor:'#DCE0FF'},brand:{fontSize:19,fontWeight:'900',letterSpacing:-.5},caption:{fontSize:8,fontWeight:'800',letterSpacing:1,marginTop:3},theme:{width:40,height:40,borderRadius:14,alignItems:'center',justifyContent:'center'},
 hero:{minHeight:190,borderRadius:25,padding:17,flexDirection:'row',overflow:'hidden',marginBottom:24},heroCopy:{flex:1,zIndex:2,justifyContent:'center',paddingRight:0},eyebrow:{fontSize:9,fontWeight:'900',letterSpacing:1.1,marginBottom:8},heroTitle:{fontSize:22,lineHeight:27,fontWeight:'900',letterSpacing:-.6,maxWidth:185,marginBottom:7},heroText:{fontSize:11,lineHeight:16,maxWidth:185,marginBottom:13},start:{minHeight:36,paddingHorizontal:12,borderRadius:12,alignSelf:'flex-start',flexDirection:'row',alignItems:'center',gap:10},startText:{color:'#FFF',fontSize:10,fontWeight:'800'},startArrow:{color:'#FFF',fontSize:14,fontWeight:'800'},art:{width:100,alignItems:'center',justifyContent:'center'},orb:{position:'absolute',width:94,height:94,borderRadius:47,right:-3,top:47},bookBack:{position:'absolute',width:58,height:72,borderRadius:8,right:12,top:62,backgroundColor:'#A7A9E9',transform:[{rotate:'9deg'}]},book:{position:'absolute',width:55,height:70,borderRadius:7,right:20,top:56,backgroundColor:'#FFF',flexDirection:'row',overflow:'hidden',transform:[{rotate:'-7deg'}]},spine:{width:7,height:'100%',backgroundColor:'#777FD6'},lines:{flex:1,paddingTop:18,paddingLeft:7,gap:5},line:{height:3,borderRadius:3,backgroundColor:'#C5C8E9'},star:{position:'absolute',right:7,top:35,color:'#8B82DE',fontSize:23},spark:{position:'absolute',left:4,bottom:38,color:'#9D8BE6',fontSize:19},
 sectionHead:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:11},sectionTitle:{fontSize:17,fontWeight:'900',letterSpacing:-.3},sectionSub:{fontSize:10,marginTop:3},live:{borderRadius:8,paddingHorizontal:8,paddingVertical:5},liveText:{fontSize:8,fontWeight:'900',letterSpacing:.8},stats:{flexDirection:'row',gap:8,marginBottom:24},stat:{flex:1,minHeight:96,borderRadius:17,padding:10,alignItems:'flex-start'},statIcon:{width:25,height:25,borderRadius:9,alignItems:'center',justifyContent:'center',marginBottom:5},statValue:{fontSize:21,lineHeight:24,fontWeight:'900',fontVariant:['tabular-nums']},statLabel:{fontSize:9,fontWeight:'600',marginTop:2},count:{fontSize:8,fontWeight:'800',letterSpacing:.7},
 grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:10,marginBottom:16},tile:{width:'48.5%',minHeight:142,borderRadius:19,padding:12,overflow:'hidden'},tileTop:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginBottom:10},tileIcon:{width:35,height:35,borderRadius:12,alignItems:'center',justifyContent:'center'},tileGlyph:{fontSize:20,fontWeight:'800'},tileIndex:{fontSize:9,fontWeight:'800'},tileTitle:{fontSize:13,fontWeight:'900',marginBottom:3},tileSub:{fontSize:9,lineHeight:13,minHeight:14},tileBottom:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:10},tileTag:{fontSize:7,fontWeight:'900',letterSpacing:.5},tileArrow:{fontSize:17,fontWeight:'800'},settings:{minHeight:64,borderRadius:17,paddingHorizontal:13,flexDirection:'row',alignItems:'center',gap:12},settingsIcon:{fontSize:21},settingsTitle:{fontSize:11,fontWeight:'900'},settingsSub:{fontSize:9,marginTop:3},timerLink:{alignItems:'center',padding:14},timerText:{fontSize:11,fontWeight:'800'},footer:{textAlign:'center',fontSize:9,marginTop:8}
});
