import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

export default function BikeDetail({ navigation, route }: any) {
  const { theme } = useTheme();
  const { bike } = route.params;
  const [selected, setSelected] = useState<number[]>([]);

  const days = [8,9,10,11,12,13,14,15,16,17,18,19,20,21];
  const occupied = [8, 9];

  const toggleDay = (d: number) => {
    if (occupied.includes(d)) return;
    setSelected(prev =>
      prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]
    );
  };

  const total = selected.length * 200;

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />
      <ScrollView contentContainerStyle={s.scroll}>

        {/* Header */}
        <View style={s.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={{ color: theme.textSecondary, fontSize: 24 }}>←</Text>
          </TouchableOpacity>
          <Text style={[s.headerTitle, { color: theme.text }]}>{bike.nome}</Text>
          <View style={{ width: 24 }} />
        </View>

        {/* Bike card */}
        <View style={[s.bikeCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={s.bikeIcon}>{bike.icon}</Text>
          <View style={s.bikeInfo}>
            <Text style={[s.bikeName, { color: theme.text }]}>{bike.nome}</Text>
            <Text style={[s.bikePreco, { color: theme.textSecondary }]}>{bike.preco}</Text>
            <View style={[s.badge, { backgroundColor: bike.disponivel ? theme.successBg : theme.dangerBg }]}>
              <Text style={[s.badgeText, { color: bike.disponivel ? theme.success : theme.danger }]}>
                {bike.disponivel ? 'Disponível' : 'Indisponível'}
              </Text>
            </View>
          </View>
        </View>

        {/* Horário */}
        <View style={[s.section, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={[s.sectionTitle, { color: theme.text }]}>Fazer reserva</Text>
          <View style={s.timeRow}>
            <View style={[s.timeBox, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <Text style={[s.timeLabel, { color: theme.textMuted }]}>Início</Text>
              <Text style={[s.timeVal, { color: theme.text }]}>09:00</Text>
            </View>
            <Text style={[{ color: theme.textMuted, fontSize: 18 }]}>→</Text>
            <View style={[s.timeBox, { backgroundColor: theme.background, borderColor: theme.border }]}>
              <Text style={[s.timeLabel, { color: theme.textMuted }]}>Fim</Text>
              <Text style={[s.timeVal, { color: theme.text }]}>17:00</Text>
            </View>
          </View>

          {/* Calendário */}
          <Text style={[s.calTitle, { color: theme.text }]}>Maio 2026</Text>
          <View style={s.calGrid}>
            {['S','T','Q','Q','S','S','D'].map((d, i) => (
              <Text key={i} style={[s.calHead, { color: theme.textMuted }]}>{d}</Text>
            ))}
            {days.map(d => (
              <TouchableOpacity
                key={d}
                style={[s.calCell, {
                  backgroundColor: occupied.includes(d)
                    ? theme.background
                    : selected.includes(d)
                    ? theme.primary
                    : theme.background,
                  borderColor: selected.includes(d) ? theme.primary : theme.border,
                }]}
                onPress={() => toggleDay(d)}>
                <Text style={[s.calText, {
                  color: occupied.includes(d)
                    ? theme.textMuted
                    : selected.includes(d)
                    ? '#fff'
                    : theme.text,
                  textDecorationLine: occupied.includes(d) ? 'line-through' : 'none',
                }]}>
                  {d}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Legenda */}
          <View style={s.legend}>
            <View style={[s.dot, { backgroundColor: theme.border }]} />
            <Text style={[s.legendText, { color: theme.textMuted }]}>Ocupado</Text>
            <View style={[s.dot, { backgroundColor: theme.successBg }]} />
            <Text style={[s.legendText, { color: theme.textMuted }]}>Disponível</Text>
            <View style={[s.dot, { backgroundColor: theme.primary }]} />
            <Text style={[s.legendText, { color: theme.textMuted }]}>Selecionado</Text>
          </View>
        </View>

        {/* Total */}
        <View style={s.totalRow}>
          <Text style={[s.totalLabel, { color: theme.textSecondary }]}>
            Total estimado ({selected.length} dias)
          </Text>
          <Text style={[s.totalVal, { color: theme.text }]}>{total}$</Text>
        </View>

        <TouchableOpacity
          style={[s.btnConfirm, { backgroundColor: theme.primary }]}
          onPress={() => navigation.navigate('Reservas')}>
          <Text style={s.btnConfirmText}>Confirmar reserva</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 50, paddingBottom: 40 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  headerTitle: { fontSize: 16, fontWeight: '600' },
  bikeCard: { flexDirection: 'row', borderRadius: 14, borderWidth: 1, padding: 16, alignItems: 'center', gap: 16, marginBottom: 16 },
  bikeIcon: { fontSize: 60 },
  bikeInfo: { flex: 1 },
  bikeName: { fontSize: 16, fontWeight: '600', marginBottom: 4 },
  bikePreco: { fontSize: 13, marginBottom: 8 },
  badge: { alignSelf: 'flex-start', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  badgeText: { fontSize: 11, fontWeight: '500' },
  section: { borderRadius: 14, borderWidth: 1, padding: 16, marginBottom: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '600', marginBottom: 14 },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginBottom: 16 },
  timeBox: { flex: 1, borderWidth: 1, borderRadius: 10, padding: 10 },
  timeLabel: { fontSize: 10, marginBottom: 2 },
  timeVal: { fontSize: 13, fontWeight: '500' },
  calTitle: { fontSize: 13, fontWeight: '600', marginBottom: 10 },
  calGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  calHead: { width: 36, textAlign: 'center', fontSize: 11, marginBottom: 4 },
  calCell: { width: 36, height: 36, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  calText: { fontSize: 12 },
  legend: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 12 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { fontSize: 10, marginRight: 8 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  totalLabel: { fontSize: 13 },
  totalVal: { fontSize: 20, fontWeight: '700' },
  btnConfirm: { height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  btnConfirmText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});