import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, StatusBar } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import BottomNav from '../components/BottomNav';

const frota = [
  { id: 1, nome: 'City Cruiser X1', preco: '200$/hora', icon: '🚲', temReserva: false },
  { id: 2, nome: 'Mountain Pro 500', preco: '200$/hora', icon: '🏔️', temReserva: true },
  { id: 3, nome: 'E-Bike Urban', preco: '200$/hora', icon: '⚡', temReserva: false },
  { id: 4, nome: 'Vintage Cruiser', preco: '100$/hora', icon: '🏛️', temReserva: false },
];

export default function Admin({ navigation }: any) {
  const { theme } = useTheme();
  const [tab, setTab] = useState('Bicicletas');

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />
      <ScrollView contentContainerStyle={s.scroll}>

        <View style={s.header}>
          <Text style={[s.title, { color: theme.text }]}>Admin</Text>
          <View style={[s.adminBadge, { backgroundColor: '#2a1a3a' }]}>
            <Text style={{ color: '#a78bfa', fontSize: 11, fontWeight: '600' }}>Admin</Text>
          </View>
        </View>

        {/* Tabs */}
        <View style={s.tabs}>
          {['Bicicletas', 'Reservas'].map(t => (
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
        </View>

        {/* Stats */}
        <View style={s.statsRow}>
          <View style={[s.stat, { backgroundColor: theme.card }]}>
            <Text style={[s.statNum, { color: theme.text }]}>12</Text>
            <Text style={[s.statLbl, { color: theme.textMuted }]}>Total frota</Text>
          </View>
          <View style={[s.stat, { backgroundColor: theme.card }]}>
            <Text style={[s.statNum, { color: theme.success }]}>9</Text>
            <Text style={[s.statLbl, { color: theme.textMuted }]}>Disponíveis</Text>
          </View>
          <View style={[s.stat, { backgroundColor: theme.card }]}>
            <Text style={[s.statNum, { color: theme.warning }]}>5</Text>
            <Text style={[s.statLbl, { color: theme.textMuted }]}>Reservadas</Text>
          </View>
        </View>

        {tab === 'Bicicletas' && (
          <>
            <View style={s.sectionHeader}>
              <Text style={[s.sectionTitle, { color: theme.text }]}>Frota</Text>
              <TouchableOpacity style={[s.addBtn, { backgroundColor: theme.primary }]}>
                <Text style={s.addBtnText}>+ Adicionar</Text>
              </TouchableOpacity>
            </View>

            {frota.map(bike => (
              <View key={bike.id} style={[s.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <View style={s.cardRow}>
                  <Text style={s.cardIcon}>{bike.icon}</Text>
                  <View style={s.cardInfo}>
                    <Text style={[s.cardName, { color: theme.text }]}>{bike.nome}</Text>
                    <Text style={[s.cardPreco, { color: theme.textSecondary }]}>{bike.preco}</Text>
                  </View>
                  <View style={s.actions}>
                    <TouchableOpacity style={[s.actionBtn, { borderColor: theme.border }]}>
                      <Text style={{ color: theme.textSecondary, fontSize: 13 }}>✎</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={[s.actionBtn, { borderColor: bike.temReserva ? theme.border : theme.danger }]}
                      disabled={bike.temReserva}>
                      <Text style={{ color: bike.temReserva ? theme.textMuted : theme.danger, fontSize: 13 }}>🗑</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                {bike.temReserva && (
                  <Text style={[s.warning, { color: theme.warning }]}>
                    ⚠ Tem reserva ativa — não pode remover
                  </Text>
                )}
              </View>
            ))}
          </>
        )}

        {tab === 'Reservas' && (
          <View style={[s.card, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[{ color: theme.textSecondary, textAlign: 'center', padding: 20 }]}>
              Lista de todas as reservas em breve...
            </Text>
          </View>
        )}

      </ScrollView>
      <BottomNav navigation={navigation} active="Admin" />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 50, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 22, fontWeight: '700' },
  adminBadge: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  tabs: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  tabBtn: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 7 },
  tabText: { fontSize: 13 },
  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  stat: { flex: 1, borderRadius: 10, padding: 12, alignItems: 'center' },
  statNum: { fontSize: 20, fontWeight: '700' },
  statLbl: { fontSize: 10, marginTop: 2 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 15, fontWeight: '600' },
  addBtn: { borderRadius: 8, paddingHorizontal: 12, paddingVertical: 7 },
  addBtnText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  card: { borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10 },
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  cardIcon: { fontSize: 30 },
  cardInfo: { flex: 1 },
  cardName: { fontSize: 14, fontWeight: '600' },
  cardPreco: { fontSize: 12, marginTop: 2 },
  actions: { flexDirection: 'row', gap: 6 },
  actionBtn: { borderWidth: 1, borderRadius: 7, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  warning: { fontSize: 11, marginTop: 8 },
});