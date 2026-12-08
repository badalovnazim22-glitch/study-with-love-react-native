import React from 'react';
import {ScrollView,StyleSheet,Text,View,ViewStyle} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {useAppTheme} from '@/theme/ThemeProvider';
export function StudioScreen({children}:{children:React.ReactNode}){
 const {colors}=useAppTheme();
 return <SafeAreaView style={[u.safe,{backgroundColor:colors.background}]} edges={['top']}><ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={u.content}>{children}</ScrollView></SafeAreaView>;
}
export function StudioHeader({eyebrow,title,subtitle,right}:{eyebrow:string;title:string;subtitle?:string;right?:React.ReactNode}){
 const {colors}=useAppTheme();
 return <View style={u.header}><View style={{flex:1}}><Text style={[u.eyebrow,{color:colors.accent}]}>{eyebrow}</Text><Text style={[u.title,{color:colors.text}]}>{title}</Text>{subtitle?<Text style={[u.subtitle,{color:colors.muted}]}>{subtitle}</Text>:null}</View>{right}</View>;
}
export function StudioCard({children,style}:{children:React.ReactNode;style?:ViewStyle}){
 const {colors}=useAppTheme();return <View style={[u.card,{backgroundColor:colors.surface,borderColor:colors.border},style]}>{children}</View>;
}
export function StudioSection({title,action}:{title:string;action?:string}){
 const {colors}=useAppTheme();return <View style={u.section}><Text style={[u.sectionTitle,{color:colors.text}]}>{title}</Text>{action?<Text style={[u.action,{color:colors.accent}]}>{action}</Text>:null}</View>;
}
export function StudioIcon({symbol,tint}:{symbol:string;tint?:string}){
 const {colors}=useAppTheme();return <View style={[u.icon,{backgroundColor:(tint||colors.accent)+'18'}]}><Text style={[u.iconText,{color:tint||colors.accent}]}>{symbol}</Text></View>;
}
export function StudioProgress({value}:{value:number}){
 const {colors}=useAppTheme();return <View style={[u.track,{backgroundColor:colors.border}]}><View style={[u.fill,{width:Math.max(0,Math.min(100,value))+'%',backgroundColor:colors.accent}]}/></View>;
}
const u=StyleSheet.create({
 safe:{flex:1},content:{paddingHorizontal:20,paddingTop:17,paddingBottom:35},
 header:{flexDirection:'row',alignItems:'center',marginBottom:23,minHeight:76},
 eyebrow:{fontSize:8,fontWeight:'900',letterSpacing:1.5,marginBottom:7},
 title:{fontSize:32,lineHeight:37,fontWeight:'900',letterSpacing:-1.1},
 subtitle:{fontSize:11,lineHeight:17,marginTop:6,maxWidth:290},
 card:{borderRadius:22,borderWidth:1,padding:16,marginBottom:12},
 section:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:20,marginBottom:11},
 sectionTitle:{fontSize:16,fontWeight:'900',letterSpacing:-.25},
 action:{fontSize:8,fontWeight:'900',letterSpacing:1},
 icon:{width:42,height:42,borderRadius:14,alignItems:'center',justifyContent:'center'},
 iconText:{fontSize:20,fontWeight:'700'},
 track:{height:7,borderRadius:8,overflow:'hidden'},
 fill:{height:7,borderRadius:8}
});