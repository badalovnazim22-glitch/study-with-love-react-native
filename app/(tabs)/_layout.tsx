import { Tabs } from 'expo-router';
import { useAppTheme } from '@/theme/ThemeProvider';

export default function TabsLayout() {
  const { colors } = useAppTheme();
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: colors.accent,
      tabBarInactiveTintColor: colors.muted,
      tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      sceneStyle: { backgroundColor: colors.background }
    }}>
      <Tabs.Screen name="index" options={{ title: 'Главная' }} />
      <Tabs.Screen name="planner" options={{ title: 'Планер' }} />
      <Tabs.Screen name="quiz" options={{ title: 'Викторина' }} />
      <Tabs.Screen name="achievements" options={{ title: 'Достижения' }} />
      <Tabs.Screen name="settings" options={{ title: 'Настройки' }} />
    </Tabs>
  );
}