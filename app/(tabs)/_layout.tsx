import {Tabs} from 'expo-router';
import {Text,View} from 'react-native';
import Animated,{useAnimatedStyle,useSharedValue,withSpring} from 'react-native-reanimated';
import {useEffect} from 'react';
import {useAppTheme} from '@/theme/ThemeProvider';
const icons:Record<string,string>={index:'⌂',lessons:'▤',quiz:'✳',diary:'▧',timer:'◷'};
function Icon({name,focused,color}:{name:string;focused:boolean;color:string}){
 const scale=useSharedValue(1);
 useEffect(()=>{scale.value=withSpring(focused?1.12:1,{damping:15,stiffness:180})},[focused,scale]);
 const style=useAnimatedStyle(()=>({transform:[{scale:scale.value}]}));
 return <Animated.View style={style}><View style={{width:46,height:38,borderRadius:14,alignItems:'center',justifyContent:'center',backgroundColor:focused?'#8872D61A':'transparent'}}><Text style={{fontSize:22,fontWeight:'700',color}}>{icons[name]}</Text></View></Animated.View>;
}
export default function TabsLayout(){
 const {colors}=useAppTheme();
 return <Tabs screenOptions={({route})=>({headerShown:false,tabBarShowLabel:false,tabBarActiveTintColor:colors.accent,tabBarInactiveTintColor:colors.muted,tabBarHideOnKeyboard:true,tabBarIcon:({color,focused})=><Icon name={route.name} color={String(color)} focused={focused}/>,tabBarStyle:{backgroundColor:colors.surface,borderTopWidth:1,borderTopColor:colors.border,height:65,paddingTop:8,paddingBottom:7,elevation:0},sceneStyle:{backgroundColor:colors.background}})}><Tabs.Screen name="index"/><Tabs.Screen name="lessons"/><Tabs.Screen name="quiz"/><Tabs.Screen name="diary"/><Tabs.Screen name="timer"/><Tabs.Screen name="planner" options={{href:null}}/><Tabs.Screen name="achievements" options={{href:null}}/><Tabs.Screen name="settings" options={{href:null}}/></Tabs>;
}