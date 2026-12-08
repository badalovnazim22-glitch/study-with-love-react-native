import React,{createContext,useContext,useMemo,useState} from 'react';
export const lightColors={background:'#F7F4FF',surface:'#FFFFFF',text:'#241B35',muted:'#82778F',accent:'#8060D8',border:'#E6DFF2'} as const;
export const darkColors={background:'#171321',surface:'#211B2D',text:'#F7F2FF',muted:'#B6A9C5',accent:'#B49AFF',border:'#3A3048'} as const;
type Colors=typeof lightColors;
type Value={colors:Colors;isDark:boolean;toggleTheme:()=>void};
const Context=createContext<Value|null>(null);
export function ThemeProvider({children}:React.PropsWithChildren){
 const [isDark,setDark]=useState(false);
 const value=useMemo<Value>(()=>({colors:(isDark?darkColors:lightColors) as Colors,isDark,toggleTheme:()=>setDark(v=>!v)}),[isDark]);
 return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useAppTheme(){const value=useContext(Context);if(!value)throw new Error('useAppTheme must be used inside ThemeProvider');return value;}