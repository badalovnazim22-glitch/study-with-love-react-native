import {useCallback,useState} from 'react';
import {Pressable,ScrollView,StyleSheet,Text,View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useFocusEffect,useRouter} from 'expo-router';
import {sqlite} from '@/database/client';
import {useAppTheme} from '@/theme/ThemeProvider';

type Stats={streak:number;sessions:number;record:number;today:number};
const empty:Stats={streak:0,sessions:0,record:0,today:0};
const destinations=[
 {title:'Учебный план',caption:'Задачи и цели',symbol:'▤',route:'/lessons' as const,tone:'#8173CE'},
 {title:'Викторина',caption:'Проверь знания',symbol:'✳',route:'/quiz' as const,tone:'#6D9CBA'},
 {title:'Дневник',caption:'Мысли и заметки',symbol:'✎',route:'/diary' as const,tone:'#C18C9C'},
 {title:'Таймер фокуса',caption:'Время для себя',symbol:'◷',route:'/timer' as const,tone:'#7EAA9A'},
 {title:'Достижения',caption:'Твои результаты',symbol:'✧',route:'/achievements' as const,tone:'#C49C62'},
 {title:'Настройки',caption:'Персонализация',symbol:'⚙',route:'/settings' as const,tone:'#8B86A6'},
];
export function HomeScreen(){
 const {colors,isDark,toggleTheme}=useAppTheme();const router=useRouter();const [stats,setStats]=useState(empty);
 useFocusEffect(useCallback(()=>{try{
  const rows=sqlite.getAllSync<{completed_at:number;duration_seconds:number}>('SELECT completed_at,duration_seconds FROM study_sessions ORDER BY completed_at DESC');
  const days=new Set(rows.map(x=>{const d=new Date(x.completed_at);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate()}));
  const day=new Date();day.setHours(0,0,0,0);const key=(d:Date)=>d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();if(!days.has(key(day)))day.setDate(day.getDate()-1);
  let streak=0;while(days.has(key(day))){streak++;day.setDate(day.getDate()-1)}
  const now=new Date();const today=rows.filter(x=>new Date(x.completed_at).toDateString()===now.toDateString()).reduce((n,x)=>n+x.duration_seconds,0);
  setStats({streak,sessions:rows.length,record:rows.reduce((n,x)=>Math.max(n,Math.round(x.duration_seconds/60)),0),today:Math.round(today/60)});
 }catch{setStats(empty)}},[]));
 return <SafeAreaView style={[s.safe,{backgroundColor:colors.background}]} edges={['top']}>
  <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={s.content}>
   <View style={s.header}>
    <View style={s.brandMark}><Text style={s.brandMarkText}>sl</Text><View style={s.brandDot}/></View>
    <View style={{flex:1}}><Text style={[s.brand,{color:colors.text}]}>Study with Love</Text><Text style={[s.brandCaption,{color:colors.muted}]}>ТВОЁ ВРЕМЯ РАСТИ</Text></View>
    <Pressable accessibilityLabel="Сменить тему" onPress={toggleTheme} style={[s.themeButton,{backgroundColor:colors.surface,borderColor:colors.border}]}><Text style={{fontSize:19,color:colors.accent}}>{isDark?'☼':'◐'}</Text></Pressable>
   </View>
   <View style={[s.hero,{backgroundColor:isDark?'#302943':'#EAE6F8'}]}>
    <View style={s.heroCopy}>
     <View style={s.pill}><View style={s.pillDot}/><Text style={s.pillText}>ТВОЙ НОВЫЙ ДЕНЬ</Text></View>
     <Text style={[s.heroTitle,{color:isDark?'#F8F4FF':'#29243D'}]}>Маленькие шаги. Большие перемены.</Text>
     <Text style={[s.heroSub,{color:isDark?'#C8C0D9':'#77718B'}]}>Создай свой ритм и двигайся к целям спокойно.</Text>
     <Pressable onPress={()=>router.push('/timer')} style={s.heroButton}><Text style={s.heroButtonText}>Начать фокус-сессию  ↗</Text></Pressable>
    </View>
    <View style={s.illustration} accessibilityElementsHidden>
     <View style={s.orbit}/><View style={s.orbitSmall}/>
     <View style={s.book}><View style={s.bookSpine}/><View style={s.bookPage}><View style={s.pageLine}/><View style={s.pageLine}/><View style={[s.pageLine,{width:13}]}/><View style={s.pageFlower}><Text style={{color:'#8B79CC',fontSize:19}}>✦</Text></View></View></View>
     <View style={s.sparkleOne}/><View style={s.sparkleTwo}/>
    </View>
   </View>
   <View style={s.sectionHead}><Text style={[s.sectionTitle,{color:colors.text}]}>Твой прогресс</Text><Text style={[s.sectionMeta,{color:colors.muted}]}>СЕГОДНЯ</Text></View>
   <View style={s.statsRow}>
    <Stat value={String(stats.streak)} label="Дней подряд" symbol="♨" tone="#D18C79" colors={colors}/>
    <Stat value={String(stats.sessions)} label="Занятий" symbol="✧" tone="#7D83C8" colors={colors}/>
    <Stat value={stats.record+'м'} label="Рекорд" symbol="◷" tone="#9A7BC8" colors={colors}/>
   </View>
   <View style={[s.todayCard,{backgroundColor:colors.surface,borderColor:colors.border}]}>
    <View style={s.todayIcon}><Text style={{fontSize:18,color:colors.accent}}>✦</Text></View>
    <View style={{flex:1}}><Text style={[s.todayLabel,{color:colors.muted}]}>ВРЕМЯ В ФОКУСЕ СЕГОДНЯ</Text><Text style={[s.todayValue,{color:colors.text}]}>{stats.today} <Text style={s.todayUnit}>минут</Text></Text></View>
    <Pressable onPress={()=>router.push('/timer')}><Text style={{fontSize:23,color:colors.accent}}>↗</Text></Pressable>
   </View>
   <View style={s.sectionHead}><Text style={[s.sectionTitle,{color:colors.text}]}>Твоё пространство</Text><Text style={[s.sectionMeta,{color:colors.muted}]}>6 РАЗДЕЛОВ</Text></View>
   <View style={s.grid}>{destinations.map(item=><Pressable key={item.title} onPress={()=>router.push(item.route)} style={({pressed})=>[s.tile,{backgroundColor:colors.surface,borderColor:colors.border,opacity:pressed?.82:1}]}>
    <View style={[s.tileIcon,{backgroundColor:item.tone+'19'}]}><Text style={{fontSize:21,color:item.tone,fontWeight:'700'}}>{item.symbol}</Text></View>
    <View style={s.tileText}><Text style={[s.tileTitle,{color:colors.text}]}>{item.title}</Text><Text style={[s.tileCaption,{color:colors.muted}]}>{item.caption}</Text></View>
    <Text style={[s.tileArrow,{color:colors.muted}]}>↗</Text>
   </Pressable>)}</View>
   <Text style={[s.footer,{color:colors.muted}]}>Создавай свой путь — в собственном темпе.</Text>
  </ScrollView>
 </SafeAreaView>;
}
function Stat({value,label,symbol,tone,colors}:{value:string;label:string;symbol:string;tone:string;colors:{surface:string;text:string;muted:string;border:string}}){
 return <View style={[s.stat,{backgroundColor:colors.surface,borderColor:colors.border}]}><View style={[s.statIcon,{backgroundColor:tone+'19'}]}><Text style={{fontSize:15,color:tone,fontWeight:'800'}}>{symbol}</Text></View><Text style={[s.statValue,{color:colors.text}]}>{value}</Text><Text style={[s.statLabel,{color:colors.muted}]}>{label}</Text></View>;
}
const s=StyleSheet.create({
 safe:{flex:1},content:{paddingHorizontal:19,paddingTop:9,paddingBottom:30},
 header:{height:49,flexDirection:'row',alignItems:'center',marginBottom:18},
 brandMark:{width:42,height:42,borderRadius:15,backgroundColor:'#8272C8',alignItems:'center',justifyContent:'center',marginRight:11,position:'relative'},
 brandMarkText:{fontSize:19,fontWeight:'900',color:'#FFF',letterSpacing:-1},brandDot:{position:'absolute',right:7,top:7,width:5,height:5,borderRadius:3,backgroundColor:'#DCD3FF'},
 brand:{fontSize:17,fontWeight:'900',letterSpacing:-.3},brandCaption:{fontSize:7,fontWeight:'900',letterSpacing:1.4,marginTop:3},
 themeButton:{width:40,height:40,borderRadius:14,borderWidth:1,alignItems:'center',justifyContent:'center'},
 hero:{minHeight:216,borderRadius:27,padding:17,flexDirection:'row',overflow:'hidden'},
 heroCopy:{flex:1,zIndex:2},pill:{height:22,paddingHorizontal:9,borderRadius:8,backgroundColor:'#FFFFFF70',alignSelf:'flex-start',flexDirection:'row',alignItems:'center',gap:6},
 pillDot:{width:5,height:5,borderRadius:3,backgroundColor:'#8A78C9'},pillText:{fontSize:7,fontWeight:'900',letterSpacing:1,color:'#7568A6'},
 heroTitle:{fontSize:21,lineHeight:25,fontWeight:'900',letterSpacing:-.5,marginTop:11,maxWidth:220},
 heroSub:{fontSize:10,lineHeight:15,marginTop:7,maxWidth:205},
 heroButton:{height:35,paddingHorizontal:12,borderRadius:11,backgroundColor:'#8172C8',alignSelf:'flex-start',justifyContent:'center',marginTop:13},
 heroButtonText:{color:'#FFF',fontSize:9,fontWeight:'900'},
 illustration:{width:75,alignItems:'center',justifyContent:'center',marginLeft:-5},
 orbit:{position:'absolute',width:86,height:86,borderRadius:43,backgroundColor:'#D1C8EE',opacity:.8},
 orbitSmall:{position:'absolute',width:62,height:62,borderRadius:31,borderWidth:1,borderColor:'#AFA2DC'},
 book:{width:48,height:62,borderRadius:7,backgroundColor:'#8172C8',flexDirection:'row',padding:5,transform:[{rotate:'-9deg'}],elevation:3},
 bookSpine:{width:5,backgroundColor:'#695BAF',borderTopLeftRadius:4,borderBottomLeftRadius:4},
 bookPage:{flex:1,backgroundColor:'#FFF',marginLeft:3,borderRadius:3,padding:5,justifyContent:'center',gap:4},
 pageLine:{height:2,borderRadius:2,backgroundColor:'#D8D2E9',width:'85%'},pageFlower:{position:'absolute',right:2,bottom:1},
 sparkleOne:{position:'absolute',top:22,right:4,width:6,height:6,backgroundColor:'#A99BDD',transform:[{rotate:'45deg'}]},
 sparkleTwo:{position:'absolute',bottom:22,left:0,width:5,height:5,borderRadius:3,backgroundColor:'#B69CD4'},
 sectionHead:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:23,marginBottom:11},
 sectionTitle:{fontSize:16,fontWeight:'900',letterSpacing:-.3},sectionMeta:{fontSize:8,fontWeight:'900',letterSpacing:1.1},
 statsRow:{flexDirection:'row',gap:9},stat:{flex:1,minHeight:101,borderRadius:18,borderWidth:1,padding:10},
 statIcon:{width:27,height:27,borderRadius:9,alignItems:'center',justifyContent:'center',marginBottom:8},
 statValue:{fontSize:21,fontWeight:'900',letterSpacing:-.5},statLabel:{fontSize:9,fontWeight:'700',marginTop:3},
 todayCard:{minHeight:69,borderRadius:18,borderWidth:1,paddingHorizontal:13,flexDirection:'row',alignItems:'center',gap:11,marginTop:10},
 todayIcon:{width:37,height:37,borderRadius:13,backgroundColor:'#8875D51A',alignItems:'center',justifyContent:'center'},
 todayLabel:{fontSize:7,fontWeight:'900',letterSpacing:1.1},todayValue:{fontSize:17,fontWeight:'900',marginTop:3},todayUnit:{fontSize:10,fontWeight:'600',color:'#918BA3'},
 grid:{flexDirection:'row',flexWrap:'wrap',gap:9},
 tile:{width:'48.5%',minHeight:91,borderRadius:18,borderWidth:1,padding:11,flexDirection:'row',alignItems:'center',gap:9},
 tileIcon:{width:38,height:38,borderRadius:13,alignItems:'center',justifyContent:'center'},
 tileText:{flex:1},tileTitle:{fontSize:11,fontWeight:'900'},tileCaption:{fontSize:8,marginTop:4},tileArrow:{position:'absolute',right:9,top:8,fontSize:12},
 footer:{fontSize:9,textAlign:'center',marginTop:20,letterSpacing:.2}
});