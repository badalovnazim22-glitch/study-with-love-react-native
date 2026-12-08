import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { useAppTheme } from '@/theme/ThemeProvider';

const tabIcons: Record<string, string> = {
  index: '⌂',
  planner: '▤',
  timer: '◷',
  quiz: '✳',
  achievements: '✧',
  settings: '⚙',
};

export default function TabsLayout() {
  const { colors } = useAppTheme();
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarHideOnKeyboard: true,
        tabBarLabelStyle: { fontSize: 9, fontWeight: '700', marginTop: 1 },
        tabBarIcon: ({ color, focused }) => (
          <Text style={{ color, fontSize: focused ? 22 : 20, fontWeight: focused ? '800' : '500' }}>
            {tabIcons[route.name] ?? '•'}
          </Text>
        ),
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 64,
          paddingTop: 6,
          paddingBottom: 7,
          elevation: 8,
        },
        sceneStyle: { backgroundColor: colors.background },
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Главная' }} />
      <Tabs.Screen name="planner" options={{ title: 'Планер' }} />
      <Tabs.Screen name="timer" options={{ title: 'Таймер' }} />
      <Tabs.Screen name="quiz" options={{ title: 'Викторина' }} />
      <Tabs.Screen name="achievements" options={{ title: 'Успехи' }} />
      <Tabs.Screen name="settings" options={{ title: 'Настройки' }} />
    </Tabs>
  );
}
