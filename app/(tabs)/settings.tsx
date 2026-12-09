import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppTheme } from '@/theme/ThemeProvider';
import { StudioCard, StudioHeader, StudioIcon, StudioScreen, StudioSection } from '@/components/StudioUI';

const APP_VERSION = '1.2.0';

export default function SettingsRoute() {
  const { colors, isDark, setDarkTheme } = useAppTheme();
  const router = useRouter();

  const links = [
    { title: 'Учебный план', description: 'Задачи и прогресс обучения', symbol: '▤', route: '/lessons' as const },
    { title: 'Викторина', description: 'Тренировка знаний и слов', symbol: '✳', route: '/quiz' as const },
    { title: 'Дневник', description: 'Личные заметки и мысли', symbol: '✎', route: '/diary' as const },
    { title: 'Таймер фокуса', description: 'Сессии концентрации', symbol: '◷', route: '/timer' as const },
    { title: 'Достижения', description: 'Статистика и результаты', symbol: '✧', route: '/achievements' as const },
  ];

  return (
    <StudioScreen>
      <StudioHeader eyebrow="ТВОЁ ПРОСТРАНСТВО" title="Настройки" subtitle="Спокойная среда, которая подстраивается под тебя." />

      <View style={[styles.profile, { backgroundColor: isDark ? '#302943' : '#EAE6F8' }]}>
        <View style={styles.logo}><Text style={styles.logoText}>sl.</Text><View style={styles.logoDot} /></View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.profileTitle, { color: colors.text }]}>Study with Love</Text>
          <Text style={[styles.profileSubtitle, { color: colors.muted }]}>УЧЁБА В ТВОЁМ РИТМЕ</Text>
        </View>
        <View style={[styles.versionBadge, { backgroundColor: colors.surface }]}>
          <Text style={[styles.versionText, { color: colors.accent }]}>v{APP_VERSION}</Text>
        </View>
      </View>

      <StudioSection title="Внешний вид" />
      <StudioCard style={styles.themeCard}>
        <StudioIcon symbol={isDark ? '☾' : '☼'} />
        <View style={{ flex: 1 }}>
          <Text style={[styles.itemTitle, { color: colors.text }]}>Тёмная тема</Text>
          <Text style={[styles.itemDescription, { color: colors.muted }]}>Более мягкие цвета в вечернее время.</Text>
        </View>
        <Switch value={isDark} onValueChange={setDarkTheme} trackColor={{ false: colors.border, true: colors.accent }} thumbColor="#FFFFFF" />
      </StudioCard>

      <StudioSection title="Разделы приложения" />
      <View style={styles.links}>
        {links.map(item => (
          <Pressable key={item.title} onPress={() => router.push(item.route)} style={({ pressed }) => [styles.link, { backgroundColor: colors.surface, borderColor: colors.border, opacity: pressed ? 0.78 : 1 }]}>
            <StudioIcon symbol={item.symbol} />
            <View style={{ flex: 1 }}>
              <Text style={[styles.itemTitle, { color: colors.text }]}>{item.title}</Text>
              <Text style={[styles.itemDescription, { color: colors.muted }]}>{item.description}</Text>
            </View>
            <Text style={[styles.arrow, { color: colors.muted }]}>›</Text>
          </Pressable>
        ))}
      </View>

      <StudioSection title="Данные и приложение" />
      <StudioCard style={styles.infoCard}>
        <InfoRow label="Версия приложения" value={APP_VERSION} />
        <InfoRow label="Android" value="12 и новее" />
        <InfoRow label="Хранение данных" value="Локально на устройстве" />
        <InfoRow label="Интернет" value="Не нужен для основных функций" last />
      </StudioCard>

      <View style={[styles.note, { backgroundColor: colors.accent + '12' }]}>
        <Text style={[styles.noteMark, { color: colors.accent }]}>✦</Text>
        <Text style={[styles.noteText, { color: colors.muted }]}>Твои учебные записи и результаты хранятся на устройстве. Береги свой ритм и возвращайся к занятиям тогда, когда удобно.</Text>
      </View>
      <Text style={[styles.footer, { color: colors.muted }]}>Study with Love · Учись в своём темпе</Text>
    </StudioScreen>
  );
}

function InfoRow({ label, value, last }: { label: string; value: string; last?: boolean }) {
  const { colors } = useAppTheme();
  return <View style={[styles.infoRow, !last && { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border }]}>
    <Text style={[styles.infoLabel, { color: colors.muted }]}>{label}</Text>
    <Text style={[styles.infoValue, { color: colors.text }]}>{value}</Text>
  </View>;
}

const styles = StyleSheet.create({
  profile: { minHeight: 91, borderRadius: 23, padding: 16, flexDirection: 'row', alignItems: 'center', gap: 12 },
  logo: { width: 48, height: 48, borderRadius: 17, backgroundColor: '#8272C8', alignItems: 'center', justifyContent: 'center', position: 'relative' },
  logoText: { color: '#FFF', fontSize: 19, fontWeight: '900', letterSpacing: -1 },
  logoDot: { position: 'absolute', right: 8, top: 8, width: 5, height: 5, borderRadius: 3, backgroundColor: '#DED5FF' },
  profileTitle: { fontSize: 15, fontWeight: '900', letterSpacing: -0.2 },
  profileSubtitle: { fontSize: 7, fontWeight: '900', letterSpacing: 1.2, marginTop: 4 },
  versionBadge: { paddingHorizontal: 9, paddingVertical: 6, borderRadius: 9 },
  versionText: { fontSize: 9, fontWeight: '900' },
  themeCard: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  itemTitle: { fontSize: 12, fontWeight: '900' },
  itemDescription: { fontSize: 9, lineHeight: 14, marginTop: 4 },
  links: { gap: 8 },
  link: { minHeight: 69, borderRadius: 18, borderWidth: 1, paddingHorizontal: 13, paddingVertical: 10, flexDirection: 'row', alignItems: 'center', gap: 12 },
  arrow: { fontSize: 24, fontWeight: '400', paddingLeft: 4 },
  infoCard: { paddingVertical: 3 },
  infoRow: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  infoLabel: { fontSize: 10 },
  infoValue: { fontSize: 10, fontWeight: '800', textAlign: 'right', flexShrink: 1 },
  note: { borderRadius: 17, padding: 14, flexDirection: 'row', gap: 10, marginTop: 7 },
  noteMark: { fontSize: 18, fontWeight: '900' },
  noteText: { flex: 1, fontSize: 10, lineHeight: 16 },
  footer: { textAlign: 'center', fontSize: 9, marginTop: 20 },
});
