import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import BottomNav from '../components/BottomNav';

const bikes = [
  { id: 1, nome: 'City Cruiser X1', preco: '200$/hora', disponivel: true, icon: '🚲' },
  { id: 2, nome: 'Mountain Pro 500', preco: '200$/hora', disponivel: true, icon: '🏔️' },
  { id: 3, nome: 'E-Bike Urban', preco: '200$/hora', disponivel: false, icon: '⚡' },
  { id: 4, nome: 'Vintage Cruiser', preco: '100$/hora', disponivel: true, icon: '🏛️' },
  { id: 5, nome: 'Trail Blazer', preco: '200$/hora', disponivel: false, icon: '🌲' },
  { id: 6, nome: 'Kids Fun', preco: '200$/hora', disponivel: true, icon: '😊' },
];

export default function Home({ navigation }: any) {
  const { theme } = useTheme();

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      <ScrollView contentContainerStyle={s.scroll}>
        {/* Header */}
        <View style={s.header}>
          <View>
            <Text style={[s.appName, { color: theme.primary }]}>
              Rent-a-<Text style={{ color: theme.text }}>Bike</Text>
            </Text>
          </View>
          <View style={[s.avatar, { backgroundColor: theme.card }]}>
            <Text>👤</Text>
          </View>
        </View>

        {/* Hero card */}
        <View style={[s.hero, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={s.heroLeft}>
            <Text style={[s.heroSub, { color: theme.textSecondary }]}>Explora a ilha de</Text>
            <Text style={[s.heroTitle, { color: theme.primary }]}>bicicleta</Text>
            <Text style={[s.heroDesc, { color: theme.textMuted }]}>
              Reserva online, parte à aventura.
            </Text>
            <View style={s.statsRow}>
              <View style={[s.stat, { backgroundColor: theme.background }]}>
                <Text style={[s.statNum, { color: theme.text }]}>12</Text>
                <Text style={[s.statLbl, { color: theme.textMuted }]}>Bicicletas</Text>
              </View>
              <View style={[s.stat, { backgroundColor: theme.background }]}>
                <Text style={[s.statNum, { color: theme.success }]}>200$</Text>
                <Text style={[s.statLbl, { color: theme.textMuted }]}>hora</Text>
              </View>
              <View style={[s.stat, { backgroundColor: theme.background }]}>
                <Text style={[s.statNum, { color: theme.text }]}>7 dias</Text>
                <Text style={[s.statLbl, { color: theme.textMuted }]}>semana</Text>
              </View>
            </View>
          </View>
          <Text style={s.heroEmoji}>🌙{'\n'}🚲</Text>
        </View>

        {/* Em destaque */}
        <View style={s.sectionHeader}>
          <Text style={[s.sectionTitle, { color: theme.text }]}>Em destaque</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Bikes')}>
            <Text style={[s.verTodas, { color: theme.primary }]}>Ver todas →</Text>
          </TouchableOpacity>
        </View>

        <View style={s.grid}>
          {bikes.map(bike => (
            <TouchableOpacity
              key={bike.id}
              style={[s.bikeCard, { backgroundColor: theme.card, borderColor: theme.border }]}
              onPress={() => navigation.navigate('BikeDetail', { bike })}>
              <Text style={s.bikeIcon}>{bike.icon}</Text>
              <Text style={[s.bikeName, { color: theme.text }]} numberOfLines={1}>
                {bike.nome}
              </Text>
              <Text style={[s.bikePreco, { color: theme.textSecondary }]}>{bike.preco}</Text>
              <View style={[s.badge, {
                backgroundColor: bike.disponivel ? theme.successBg : theme.dangerBg,
              }]}>
                <Text style={[s.badgeText, {
                  color: bike.disponivel ? theme.success : theme.danger,
                }]}>
                  {bike.disponivel ? 'Disponível' : 'Indisponível'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <BottomNav navigation={navigation} active="Home" />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 50, paddingBottom: 100 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  appName: { fontSize: 20, fontWeight: '700' },
  avatar: { width: 38, height: 38, borderRadius: 19, alignItems: 'center', justifyContent: 'center' },
  hero: { borderRadius: 16, borderWidth: 1, padding: 16, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  heroLeft: { flex: 1 },
  heroSub: { fontSize: 12, marginBottom: 2 },
  heroTitle: { fontSize: 22, fontWeight: '700', marginBottom: 6 },
  heroDesc: { fontSize: 12, marginBottom: 12 },
  statsRow: { flexDirection: 'row', gap: 8 },
  stat: { borderRadius: 8, paddingHorizontal: 8, paddingVertical: 6, alignItems: 'center' },
  statNum: { fontSize: 13, fontWeight: '600' },
  statLbl: { fontSize: 9 },
  heroEmoji: { fontSize: 32, textAlign: 'center' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '600' },
  verTodas: { fontSize: 13 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  bikeCard: { width: '47%', borderRadius: 12, borderWidth: 1, padding: 12, alignItems: 'center' },
  bikeIcon: { fontSize: 36, marginBottom: 8 },
  bikeName: { fontSize: 12, fontWeight: '600', textAlign: 'center', marginBottom: 4 },
  bikePreco: { fontSize: 11, marginBottom: 8 },
  badge: { borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { fontSize: 10, fontWeight: '500' },
});