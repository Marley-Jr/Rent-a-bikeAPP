import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, StatusBar, TextInput,
} from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import BottomNav from '../components/BottomNav';

const allBikes = [
  { id: 1, nome: 'City Cruiser X1', preco: '200$/hora', disponivel: true, icon: '🚲' },
  { id: 2, nome: 'Mountain Pro 500', preco: '200$/hora', disponivel: true, icon: '🏔️' },
  { id: 3, nome: 'E-Bike Urban', preco: '200$/hora', disponivel: false, icon: '⚡' },
  { id: 4, nome: 'Vintage Cruiser', preco: '100$/hora', disponivel: true, icon: '🏛️' },
  { id: 5, nome: 'Trail Blazer', preco: '200$/hora', disponivel: false, icon: '🌲' },
  { id: 6, nome: 'Kids Fun', preco: '200$/hora', disponivel: true, icon: '😊' },
];

export default function Bikes({ navigation }: any) {
  const { theme } = useTheme();
  const [filtro, setFiltro] = useState('Todas');
  const [search, setSearch] = useState('');

  const filtered = allBikes.filter(b => {
    const matchFiltro = filtro === 'Todas' || (filtro === 'Disponíveis' && b.disponivel) || (filtro === 'Indisponíveis' && !b.disponivel);
    const matchSearch = b.nome.toLowerCase().includes(search.toLowerCase());
    return matchFiltro && matchSearch;
  });

  return (
    <View style={[s.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={theme.statusBar} backgroundColor={theme.background} />

      <ScrollView contentContainerStyle={s.scroll}>
        <Text style={[s.title, { color: theme.text }]}>Bicicletas</Text>

        {/* Search */}
        <TextInput
          style={[s.search, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]}
          placeholder="Pesquisar bicicleta..."
          placeholderTextColor={theme.textMuted}
          value={search}
          onChangeText={setSearch}
        />

        {/* Filtros */}
        <View style={s.tabs}>
          {['Todas', 'Disponíveis', 'Indisponíveis', 'Montanha', 'Elétrica'].map(f => (
            <TouchableOpacity
              key={f}
              style={[s.tabBtn, {
                backgroundColor: filtro === f ? theme.primary : theme.card,
                borderColor: filtro === f ? theme.primary : theme.border,
              }]}
              onPress={() => setFiltro(f)}>
              <Text style={[s.tabText, { color: filtro === f ? '#fff' : theme.textSecondary }]}>
                {f}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Grid */}
        <View style={s.grid}>
          {filtered.map(bike => (
            <TouchableOpacity
              key={bike.id}
              style={[s.card, { backgroundColor: theme.card, borderColor: theme.border }]}
              onPress={() => navigation.navigate('BikeDetail', { bike })}>
              <Text style={s.icon}>{bike.icon}</Text>
              <Text style={[s.nome, { color: theme.text }]} numberOfLines={1}>{bike.nome}</Text>
              <Text style={[s.preco, { color: theme.textSecondary }]}>{bike.preco}</Text>
              <View style={[s.badge, { backgroundColor: bike.disponivel ? theme.successBg : theme.dangerBg }]}>
                <Text style={[s.badgeText, { color: bike.disponivel ? theme.success : theme.danger }]}>
                  {bike.disponivel ? 'Disponível' : 'Indisponível'}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <BottomNav navigation={navigation} active="Bikes" />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 50, paddingBottom: 100 },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 16 },
  search: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 11, fontSize: 14, marginBottom: 14 },
  tabs: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  tabBtn: { borderWidth: 1, borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6 },
  tabText: { fontSize: 12 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: '47%', borderRadius: 12, borderWidth: 1, padding: 12, alignItems: 'center' },
  icon: { fontSize: 40, marginBottom: 8 },
  nome: { fontSize: 12, fontWeight: '600', textAlign: 'center', marginBottom: 4 },
  preco: { fontSize: 11, marginBottom: 8 },
  badge: { borderRadius: 20, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText: { fontSize: 10, fontWeight: '500' },
});