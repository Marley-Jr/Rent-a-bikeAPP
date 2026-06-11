import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

const tabs = [
  { name: 'Home', icon: '🏠', label: 'Início' },
  { name: 'Bikes', icon: '🚲', label: 'Bicicletas' },
  { name: 'Reservas', icon: '📅', label: 'Reservas' },
  { name: 'Admin', icon: '⚙️', label: 'Admin' },
];

export default function BottomNav({ navigation, active }: any) {
  const { theme } = useTheme();

  return (
    <View style={[s.container, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
      {tabs.map(tab => (
        <TouchableOpacity
          key={tab.name}
          style={s.tab}
          onPress={() => navigation.navigate(tab.name)}>
          <Text style={[s.icon, { opacity: active === tab.name ? 1 : 0.4 }]}>
            {tab.icon}
          </Text>
          <Text style={[s.label, {
            color: active === tab.name ? theme.primary : theme.textMuted,
            fontWeight: active === tab.name ? '600' : '400',
          }]}>
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const s = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    paddingVertical: 8,
    paddingBottom: 22,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  tab: { flex: 1, alignItems: 'center', gap: 2 },
  icon: { fontSize: 22 },
  label: { fontSize: 10 },
});