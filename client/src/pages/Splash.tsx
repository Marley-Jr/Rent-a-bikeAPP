import React from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, StatusBar, Switch,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export default function Splash({ navigation }: any) {
  const { theme, isDark, toggleTheme } = useTheme();

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      {/* Toggle */}
      <View style={s.toggleRow}>
        <Text style={[s.toggleLabel, { color: theme.textSecondary }]}>
          {isDark ? '🌙 Modo escuro' : '☀️ Modo claro'}
        </Text>
        <Switch
          value={isDark}
          onValueChange={toggleTheme}
          trackColor={{ false: '#ccc', true: theme.primary }}
          thumbColor="#fff"
        />
      </View>

      {/* Logo */}
      <View style={s.logoArea}>
        <View style={[s.logoBox, { backgroundColor: theme.card }]}>
          <Text style={s.logoIcon}>🚲</Text>
        </View>
        <Text style={[s.logoTitle, { color: theme.text }]}>
          Rent-a-<Text style={{ color: theme.primary }}>Bike</Text>
        </Text>
        <Text style={[s.tagline, { color: theme.textSecondary }]}>
          Explora a ilha de bicicleta.{'\n'}Reserva online, parte à aventura.
        </Text>
      </View>

      {/* Ilustração */}
      <View style={[s.illustration, { backgroundColor: theme.card, borderColor: theme.border }]}>
        <Text style={s.moon}>🌙</Text>
        <Text style={s.bike}>🚲</Text>
        <Text style={[s.illustrationText, { color: theme.textMuted }]}>
          A tua próxima aventura começa aqui
        </Text>
      </View>

      {/* Botões */}
      <View style={s.buttons}>
        <TouchableOpacity
          style={[s.btnPrimary, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('Login')}>
          <Text style={s.btnPrimaryText}>Entrar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[s.btnSecondary, { borderColor: theme.primary }]}
          onPress={() => navigation.navigate('Register')}>
          <Text style={[s.btnSecondaryText, { color: theme.primary }]}>
            Criar conta
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={[s.footer, { color: theme.textMuted }]}>
        Mindelo, São Vicente · Est. 2026
      </Text>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 50, paddingBottom: 30 },
  toggleRow: { flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center', gap: 8, marginBottom: 16 },
  toggleLabel: { fontSize: 13 },
  logoArea: { alignItems: 'center', marginBottom: 28 },
  logoBox: { width: 72, height: 72, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  logoIcon: { fontSize: 36 },
  logoTitle: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  tagline: { fontSize: 14, textAlign: 'center', lineHeight: 22 },
  illustration: { flex: 1, borderRadius: 24, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 28 },
  moon: { fontSize: 48, position: 'absolute', top: 24, right: 32 },
  bike: { fontSize: 90 },
  illustrationText: { fontSize: 13, marginTop: 12 },
  buttons: { gap: 12, marginBottom: 20 },
  btnPrimary: { height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  btnSecondary: { height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5 },
  btnSecondaryText: { fontSize: 16, fontWeight: '600' },
  footer: { textAlign: 'center', fontSize: 12 },
});