import 'react-native-gesture-handler';
import React from 'react';
import { ThemeProvider } from './client/src/contexts/ThemeContext';
import Splash from './client/src/pages/Splash';

// Mock temporário do objeto navigation para o ecrã abrir sem crashar ao clicar
const mockNavigation = {
  navigate: (screenName: string) => console.log("A navegar para: ", screenName),
  goBack: () => console.log("A voltar para trás"),
};

export default function App() {
  return (
    <ThemeProvider>
      <Splash navigation={mockNavigation} />
    </ThemeProvider>
  );
}