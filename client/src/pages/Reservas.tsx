import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import BottomNav from '../components/BottomNav';

const reservas = [
  { id: 1, bike: 'City Cruiser X1', icon: '🚲', data: '24 Abr · 08:00 – 11:00', duracao: '3 horas', preco: '600$', estado: 'Ativa' },
  { id: 2, bike: 'Mountain Pro 500', icon: '🏔️', data: '18 Abr · 14:00 – 17:00', duracao: '3 horas', preco: '450$', estado: 'Pendente' },
  { id: 3, bike: 'E-Bike Urban', icon: '⚡', data: '10 Abr · 09:00 – 11:00', duracao: '1 hora', preco: '200$', estado: 'Cancelada' },
  { id: 4, bike: 'Mountain Pro 500', icon: '🏔️', data: '5 Abr · 10:00 – 17:00', duracao: '3 horas', preco: '450$', estado: 'Concluída' },
  { id: 5, bike: 'E-Bike Urban', icon: '⚡', data: '2 Abr · 09:00 – 11:00', duracao: '1 hora', preco: '200$', estado: 'Cancelada' },
];

export default function Reservas({ navigation }: any) {
  const { theme } = useTheme();
  const [tab, setTab] = useState('Todas');

  const tabs = ['Todas', 'Ativas', 'Pendente', 'Concluída', 'Cancelada'];

  const filtered = reservas.filter(r =>
    tab === 'Todas' || r.estado === tab
  );

  const estadoColor = (e: string) => {
    if (e === 'Ativa') return { bg: theme.successBg, text: theme.success };
    if (e === 'Pendente') return { bg: theme.warningBg, text: theme.warning };
    if (e === 'Cancelada') return { bg: theme.dangerBg, text: theme.danger };
    return { bg: theme.card, text: theme.textSecondary };
  };

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />
      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={[s.title, { color: theme.text }]}>As minhas reservas</Text>
        <Text style={[s.subtitle, { color: theme.textSecondary }]}>Historial e reservas ativas</Text>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.tabsScroll}>
          {tabs.map(t => (
            <TouchableOpacity
              key={t}
              style={[s.tabBtn, {
                backgroundColor: tab === t ? theme.primary : theme.card,
                borderColor: tab === t ? theme.primary : theme.border,
              }]}
              onPress={() => setTab(t)}>
              <Text style={[s.tabText, { color: tab === t ? '#fff' : theme.textSecondary }]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {filtered.map(r => {
          const c = estadoColor(r.estado);
          return (
            <View key={r.id} style={[s.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
              <View style={s.cardHeader}>
                <View style={s.cardLeft}>
                  <Text style={s.cardIcon}>{r.icon}</Text>
                  <View>
                    <Text style={[s.cardName, { color: theme.text }]}>{r.bike}</Text>
                    <Text style={[s.cardData, { color: theme.textSecondary }]}>{r.data}</Text>
                    <Text style={[s.cardData, { color: theme.textSecondary }]}>{r.duracao} · {r.preco}</Text>
                  </View>
                </View>
                <View style={[s.badge, { backgroundColor: c.bg }]}>
                  <Text style={[s.badgeText, { color: c.text }]}>{r.estado}</Text>
                </View>
              </View>
              {r.estado === 'Ativa' && (
                <>
                  <View style={[s.divider, { backgroundColor: theme.border }]} />
                  <TouchableOpacity style={[s.cancelBtn, { borderColor: theme.danger }]}>
                    <Text style={[s.cancelText, { color: theme.danger }]}>✕  Cancelar reserva</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          );
        })}
      </ScrollView>
      <BottomNav navigation={navigation} active="Reservas" />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 50, paddingBottom: 100 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 4 },
  subtitle: { fontSize: 13, marginBottom: 16 },
  tabsScroll: { marginBottom: 16 },
  tabBtn: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 14, paddingVertical: 6, marginRight: 8 },
  tabText: { fontSize: 12 },
  card: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 12 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  cardLeft: { flexDirection: 'row', gap: 12, flex: 1 },
  cardIcon: { fontSize: 32 },
  cardName: { fontSize: 14, fontWeight: '600', marginBottom: 3 },
  cardData: { fontSize: 12 },
  badge: { borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3, alignSelf: 'flex-start' },
  badgeText: { fontSize: 11, fontWeight: '500' },
  divider: { height: 1, marginVertical: 10 },
  cancelBtn: { borderWidth: 1, borderRadius: 8, paddingVertical: 8, alignItems: 'center' },
  cancelText: { fontSize: 13, fontWeight: '500' },
});