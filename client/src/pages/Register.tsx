import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, StatusBar, ScrollView,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export default function Register({ navigation }: any) {
  const { theme } = useTheme();
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [email, setEmail] = useState('');
  const [telemovel, setTelemovel] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [error, setError] = useState('');

  const handleRegister = () => {
    if (!nome || !email || !password || !confirmPass) {
      setError('Preenche todos os campos obrigatórios.');
      return;
    }
    if (password !== confirmPass) {
      setError('As palavras-passe não coincidem.');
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

      <Text style={[s.title, { color: theme.text }]}>Criar conta 🎉</Text>
      <Text style={[s.subtitle, { color: theme.textSecondary }]}>
        Regista-te e começa a explorar a ilha
      </Text>

      {error !== '' && (
        <View style={[s.errorBox, { backgroundColor: theme.dangerBg, borderColor: theme.danger }]}>
          <Text style={[s.errorText, { color: theme.danger }]}>{error}</Text>
        </View>
      )}

      <View style={s.row}>
        <View style={s.half}>
          <Text style={[s.label, { color: theme.textSecondary }]}>NOME</Text>
          <TextInput
            style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]}
            placeholder="João"
            placeholderTextColor={theme.textMuted}
            value={nome}
            onChangeText={setNome}
          />
        </View>
        <View style={s.half}>
          <Text style={[s.label, { color: theme.textSecondary }]}>APELIDO</Text>
          <TextInput
            style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]}
            placeholder="Silva"
            placeholderTextColor={theme.textMuted}
            value={apelido}
            onChangeText={setApelido}
          />
        </View>
      </View>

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

      <Text style={[s.label, { color: theme.textSecondary }]}>TELEMÓVEL</Text>
      <TextInput
        style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]}
        placeholder="+238 XXX XXX XXX"
        placeholderTextColor={theme.textMuted}
        value={telemovel}
        onChangeText={setTelemovel}
        keyboardType="phone-pad"
      />

      <Text style={[s.label, { color: theme.textSecondary }]}>PALAVRA-PASSE</Text>
      <TextInput
        style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]}
        placeholder="••••••••"
        placeholderTextColor={theme.textMuted}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Text style={[s.label, { color: theme.textSecondary }]}>CONFIRMAR PASSE</Text>
      <TextInput
        style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]}
        placeholder="••••••••"
        placeholderTextColor={theme.textMuted}
        value={confirmPass}
        onChangeText={setConfirmPass}
        secureTextEntry
      />

      <TouchableOpacity
        style={[s.btnPrimary, { backgroundColor: theme.primary }]}
        onPress={handleRegister}>
        <Text style={s.btnPrimaryText}>Criar conta</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')} style={{ marginTop: 16 }}>
        <Text style={[s.link, { color: theme.textSecondary }]}>
          Já tens conta?{' '}
          <Text style={{ color: theme.primary }}>Entrar</Text>
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const s = StyleSheet.create({
  container: { paddingHorizontal: 24, paddingTop: 50, paddingBottom: 40 },
  back: { marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 6 },
  subtitle: { fontSize: 14, marginBottom: 24, lineHeight: 20 },
  errorBox: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 14 },
  errorText: { fontSize: 13 },
  row: { flexDirection: 'row', gap: 12 },
  half: { flex: 1 },
  label: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, marginBottom: 6, marginTop: 14 },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14 },
  btnPrimary: { height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginTop: 24 },
  btnPrimaryText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  link: { textAlign: 'center', fontSize: 14 },
});