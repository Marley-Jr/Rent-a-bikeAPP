import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, StatusBar, ScrollView,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export default function Login({ navigation }: any) {
  const { theme } = useTheme();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      setError('Preenche todos os campos.');
      return;
    }
    setError('');
    navigation.navigate('Home');
  };

  return (
    <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={s.container}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      <TouchableOpacity onPress={() => navigation.goBack()} style={s.back}>
        <Text style={{ color: theme.textSecondary, fontSize: 24 }}>←</Text>
      </TouchableOpacity>

      <View style={s.logoRow}>
        <View style={[s.logoBox, { backgroundColor: theme.card }]}>
          <Text style={{ fontSize: 28 }}>🚲</Text>
        </View>
      </View>

      <Text style={[s.title, { color: theme.text }]}>Bem-vindo de volta 👋</Text>
      <Text style={[s.subtitle, { color: theme.textSecondary }]}>
        Inicia sessão para gerir as tuas reservas
      </Text>

      {error !== '' && (
        <View style={[s.errorBox, { backgroundColor: theme.dangerBg, borderColor: theme.danger }]}>
          <Text style={[s.errorText, { color: theme.danger }]}>{error}</Text>
        </View>
      )}

      <Text style={[s.label, { color: theme.textSecondary }]}>E-MAIL</Text>
      <TextInput
        style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]}
        placeholder="exemplo@email.com"
        placeholderTextColor={theme.textMuted}
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={[s.label, { color: theme.textSecondary }]}>PALAVRA-PASSE</Text>
      <View style={s.passRow}>
        <TextInput
          style={[s.input, s.passInput, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]}
          placeholder="••••••••"
          placeholderTextColor={theme.textMuted}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!showPass}
        />
        <TouchableOpacity style={s.eyeBtn} onPress={() => setShowPass(!showPass)}>
          <Text style={{ color: theme.textSecondary }}>{showPass ? '🙈' : '👁️'}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={[s.btnPrimary, { backgroundColor: theme.primary }]}
        onPress={handleLogin}>
        <Text style={s.btnPrimaryText}>Entrar</Text>
      </TouchableOpacity>

      <View style={s.divider}>
        <View style={[s.line, { backgroundColor: theme.border }]} />
      </View>

      <TouchableOpacity onPress={() => navigation.navigate('Register')}>
        <Text style={[s.link, { color: theme.textSecondary }]}>
          Não tens conta?{' '}
          <Text style={{ color: theme.primary }}>Regista-te</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { paddingHorizontal: 24, paddingTop: 50, paddingBottom: 40 },
  back: { marginBottom: 16 },
  logoRow: { alignItems: 'center', marginBottom: 20 },
  logoBox: { width: 60, height: 60, borderRadius: 16, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 6 },
  subtitle: { fontSize: 14, marginBottom: 24, lineHeight: 20 },
  errorBox: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 14 },
  errorText: { fontSize: 13 },
  label: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, marginBottom: 6, marginTop: 14 },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, marginBottom: 4 },
  passRow: { position: 'relative' },
  passInput: { paddingRight: 44 },
  eyeBtn: { position: 'absolute', right: 12, top: 12 },
  btnPrimary: { height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  divider: { alignItems: 'center', marginVertical: 20 },
  line: { height: 1, width: '100%' },
  link: { textAlign: 'center', fontSize: 14 },
});