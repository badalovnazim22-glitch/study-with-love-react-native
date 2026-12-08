import { Tabs } from 'expo-router';
import { Text, type TextStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated';
import { useEffect } from 'react';
import { useAppTheme } from '@/theme/ThemeProvider';

const icons: Record<string, string> = {
  index: '⌂',
  lessons: '▤',
  quiz: '✳',
  diary: '▧',
  timer: '◷',
};

function TabIcon({ name, color, focused }: { name: string; color: NonNullable<TextStyle['color']>; focused: boolean }) {
  const scale = useSharedValue(focused ? 1.16 : 1);
  const opacity = useSharedValue(focused ? 1 : 0.72);
  useEffect(() => {
    scale.value = withSpring(focused ? 1.16 : 1, { damping: 13, stiffness: 180 });
    opacity.value = withTiming(focused ? 1 : 0.72, { duration: 180 });
  }, [focused, opacity, scale]);
  const style = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }], opacity: opacity.value }));
  return <Animated.View style={style}><Text style={{ color, fontSize: 25, fontWeight: focused ? '700' : '400' }}>{icons[name] ?? '•'}</Text></Animated.View>;
}

export default function TabsLayout() {
  const { colors } = useAppTheme();
  return (
    <Tabs screenOptions={({ route }) => ({
      headerShown: false,
      tabBarShowLabel: false,
      tabBarActiveTintColor: '#8872D6',
      tabBarInactiveTintColor: '#B5AEC9',
      tabBarHideOnKeyboard: true,
      tabBarIcon: ({ color, focused }) => <TabIcon name={route.name} color={color} focused={focused} />,
      tabBarStyle: {
        backgroundColor: colors.surface,
        borderTopWidth: 0,
        height: 62,
        paddingTop: 9,
        paddingBottom: 8,
        elevation: 0,
      },
      sceneStyle: { backgroundColor: colors.background },
    })}>
      <Tabs.Screen name="index" options={{ title: 'Главная' }} />
      <Tabs.Screen name="lessons" options={{ title: 'Уроки' }} />
      <Tabs.Screen name="quiz" options={{ title: 'Викторина' }} />
      <Tabs.Screen name="diary" options={{ title: 'Дневник' }} />
      <Tabs.Screen name="timer" options={{ title: 'Таймер' }} />
      <Tabs.Screen name="planner" options={{ href: null }} />
      <Tabs.Screen name="achievements" options={{ href: null }} />
      <Tabs.Screen name="settings" options={{ href: null }} />
    </Tabs>
  );
}
