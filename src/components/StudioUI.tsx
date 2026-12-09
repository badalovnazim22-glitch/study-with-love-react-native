import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAppTheme } from '@/theme/ThemeProvider';

export function StudioScreen({ children }: { children: React.ReactNode }) {
  const { colors } = useAppTheme();
  return (
    <SafeAreaView style={[ui.safe, { backgroundColor: colors.background }]} edges={['top']}>
      <ScrollView keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false} contentContainerStyle={ui.content}>
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}

export function StudioHeader({ eyebrow, title, subtitle, right }: { eyebrow: string; title: string; subtitle?: string; right?: React.ReactNode }) {
  const { colors } = useAppTheme();
  return (
    <View style={ui.header}>
      <View style={{ flex: 1 }}>
        <Text style={[ui.eyebrow, { color: colors.accent }]}>{eyebrow}</Text>
        <Text style={[ui.title, { color: colors.text }]}>{title}</Text>
        {subtitle ? <Text style={[ui.subtitle, { color: colors.muted }]}>{subtitle}</Text> : null}
      </View>
      {right}
    </View>
  );
}

export function StudioCard({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const { colors } = useAppTheme();
  return <View style={[ui.card, { backgroundColor: colors.surface, borderColor: colors.border }, style]}>{children}</View>;
}

export function StudioSection({ title, action }: { title: string; action?: string }) {
  const { colors } = useAppTheme();
  return (
    <View style={ui.section}>
      <Text style={[ui.sectionTitle, { color: colors.text }]}>{title}</Text>
      {action ? <Text style={[ui.action, { color: colors.accent }]}>{action}</Text> : null}
    </View>
  );
}

export function StudioIcon({ symbol, tint }: { symbol: string; tint?: string }) {
  const { colors } = useAppTheme();
  const color = tint || colors.accent;
  return <View style={[ui.icon, { backgroundColor: color + '18' }]}><Text style={[ui.iconText, { color }]}>{symbol}</Text></View>;
}

export function StudioProgress({ value }: { value: number }) {
  const { colors } = useAppTheme();
  const safeValue = Math.max(0, Math.min(100, value));
  return (
    <View accessibilityRole="progressbar" accessibilityValue={{ min: 0, max: 100, now: safeValue }} style={[ui.track, { backgroundColor: colors.border }]}>
      <View style={[ui.fill, { width: safeValue + '%', backgroundColor: colors.accent }]} />
    </View>
  );
}

export function StudioAction({ label, onPress, secondary = false, disabled = false }: { label: string; onPress: () => void; secondary?: boolean; disabled?: boolean }) {
  const { colors } = useAppTheme();
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({ pressed }) => [
      ui.actionButton,
      { backgroundColor: secondary ? colors.surface : colors.accent, borderColor: secondary ? colors.border : colors.accent, opacity: disabled ? 0.45 : pressed ? 0.78 : 1 },
    ]}>
      <Text style={{ color: secondary ? colors.text : '#FFFFFF', fontSize: 12, fontWeight: '900' }}>{label}</Text>
    </Pressable>
  );
}

const ui = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingHorizontal: 20, paddingTop: 17, paddingBottom: 35 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 23, minHeight: 76, gap: 12 },
  eyebrow: { fontSize: 8, fontWeight: '900', letterSpacing: 1.5, marginBottom: 7 },
  title: { fontSize: 32, lineHeight: 37, fontWeight: '900', letterSpacing: -1.1 },
  subtitle: { fontSize: 11, lineHeight: 17, marginTop: 6, maxWidth: 290 },
  card: { borderRadius: 22, borderWidth: 1, padding: 16, marginBottom: 12 },
  section: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 20, marginBottom: 11 },
  sectionTitle: { fontSize: 16, fontWeight: '900', letterSpacing: -0.25 },
  action: { fontSize: 8, fontWeight: '900', letterSpacing: 1 },
  icon: { width: 42, height: 42, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  iconText: { fontSize: 20, fontWeight: '700' },
  track: { height: 7, borderRadius: 8, overflow: 'hidden' },
  fill: { height: 7, borderRadius: 8 },
  actionButton: { minHeight: 46, paddingHorizontal: 17, borderRadius: 14, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
