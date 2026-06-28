import 'react-native-gesture-handler';
import React, { useState } from 'react';
import { AppRegistry, View, Text, StyleSheet, StatusBar, TouchableOpacity, TextInput, ScrollView, FlatList, Alert, Modal } from 'react-native';
import { name as appName } from './app.json';

const API_URL = 'http://192.168.1.218:3000/api';

const lightTheme = {
  background: '#f4f5f7',
  card: '#ffffff',
  border: '#e2e8f0',
  primary: '#6c63ff',
  text: '#1e293b',
  textSecondary: '#64748b',
  textMuted: '#94a3b8',
  success: '#10b981',
  successBg: '#d1fae5',
  warning: '#f59e0b',
  warningBg: '#fef3c7',
  info: '#3b82f6',
  infoBg: '#dbeafe',
  danger: '#ef4444',
  dangerBg: '#fee2e2',
};

const darkTheme = {
  background: '#0d0d1f',
  card: '#111128',
  border: '#2a2a4a',
  primary: '#6c63ff',
  text: '#ffffff',
  textSecondary: '#888888',
  textMuted: '#555555',
  success: '#3dd68c',
  successBg: '#0f3d2a',
  warning: '#fcd34d',
  warningBg: '#3a2f0f',
  info: '#60a5fa',
  infoBg: '#1e293b',
  danger: '#f87171',
  dangerBg: '#3d0f0f',
};

const gerarDiasCalendario = () => {
  const diasSemana = ['SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB', 'DOM'];
  const listaDias = [];
  for (let i = 1; i <= 30; i++) {
    const indexSemana = (i - 1) % 7;
    const numFormatado = i < 10 ? `0${i}` : `${i}`;
    listaDias.push({
      id: `dia-${i}`,
      weekday: diasSemana[indexSemana],
      dayNum: numFormatado,
    });
  }
  return listaDias;
};

const CALENDAR_DAYS = gerarDiasCalendario();

function AppDeEmergencia() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const theme = isDarkMode ? darkTheme : lightTheme;

  // Alterado para começar no Splash (Bloqueado)
  const [currentScreen, setCurrentScreen] = useState('Splash');
  const [activeTab, setActiveTab] = useState('Home');
  const [selectedBike, setSelectedBike] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDayId, setSelectedDayId] = useState('dia-2');
  const [activeStatusTab, setActiveStatusTab] = useState('pendente');

  // Dados de utilizador fictícios para simular o Registo
  const [registeredUser, setRegisteredUser] = useState(null);

  const [bikesData, setBikesData] = useState([
    { id: '1', name: 'E-Bike Mindelo Pro', type: 'Elétrica', price: '1.500 CVE/dia', battery: '100% (60km)', icon: '⚡', desc: 'Perfeita para subir o Monte Verde sem erro. Confortável, autónoma e ecológica.' },
    { id: '2', name: 'Mountain Bike Trail', type: 'Montanha', price: '1.200 CVE/dia', battery: 'Manual', icon: '⛰️', desc: 'Ideal para os trilhos de terra batida e aventuras rústicas em São Vicente.' },
    { id: '3', name: 'City Cruiser Light', type: 'Urbana', price: '1.000 CVE/dia', battery: 'Manual', icon: '🚲', desc: 'Excelente para passear pela Laginha e pela Avenida Marginal com estilo.' },
    { id: '4', name: 'E-Scooter Speed', type: 'Trotinete', price: '900 CVE/dia', battery: '85% (35km)', icon: '🛴', desc: 'Rápida e prática para pequenas deslocações no centro da cidade do Mindelo.' },
  ]);

  const [myReservations, setMyReservations] = useState([
    { id: 'res-1', name: 'E-Bike Mindelo Pro', date: '01 de Junho', price: '1.500 CVE', status: 'ativa', icon: '⚡' },
    { id: 'res-2', name: 'Mountain Bike Trail', date: '04 de Junho', price: '1.200 CVE', status: 'pendente', icon: '⛰️' },
  ]);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nome, setNome] = useState('');
  const [apelido, setApelido] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [error, setError] = useState('');

  const [adminName, setAdminName] = useState('');
  const [adminType, setAdminType] = useState('Elétrica');
  const [adminPrice, setAdminPrice] = useState('');
  const [adminBattery, setAdminBattery] = useState('');
  const [adminIcon, setAdminIcon] = useState('🚲');
  const [adminDesc, setAdminDesc] = useState('');

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [bikeBeingEdited, setBikeBeingEdited] = useState(null);
  const [editPrice, setEditPrice] = useState('');
  const [editName, setEditName] = useState('');

  // FUNÇÃO DE LOGIN ADICIONADA/CORRIGIDA
  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert("Erro", "Introduza o e-mail e a palavra-passe.");
      return;
    }
    
    // Validação simples: aceita a conta criada ou uma credencial padrão (admin@bike.com / 123456)
    if ((registeredUser && email === registeredUser.email && password === registeredUser.password) || 
        (email === 'admin@bike.com' && password === '123456')) {
      setCurrentScreen('MainTabs');
      setActiveTab('Home');
    } else {
      Alert.alert("Erro de Autenticação", "E-mail ou palavra-passe incorretos.");
    }
  };

  const handleRegister = () => {
    if (!nome || !email || !password || !confirmPass) { 
      setError('Preenche todos os campos.');
      return; 
    }
    if (password !== confirmPass) { 
      setError('As senhas não coincidem.'); 
      return; 
    }
    setError('');
    setRegisteredUser({ nome, email, password });
    Alert.alert("Sucesso! 🎉", "Conta criada com sucesso! Faça login para continuar.");
    setCurrentScreen('Login');
  };

  const handleLogout = () => {
    setEmail('');
    setPassword('');
    setCurrentScreen('Splash');
  };

  const openBikeDetails = (bike) => {
    setSelectedBike(bike);
    setCurrentScreen('BikeDetail');
  };

  const handleConfirmReservation = () => {
    const chosenDay = CALENDAR_DAYS.find(d => d.id === selectedDayId);
    const newRes = {
      id: `res-${Date.now()}`,
      name: selectedBike.name,
      date: `${chosenDay.dayNum} de Junho`,
      price: selectedBike.price.split('/')[0],
      status: 'pendente',
      icon: selectedBike.icon
    };
    setMyReservations([newRes, ...myReservations]);
    setActiveStatusTab('pendente');
    
    Alert.alert(
      "Solicitado com Sucesso! 🗓️",
      "A tua reserva está PENDENTE de aprovação.",
      [{ text: "Ir para Reservas", onPress: () => {
        setCurrentScreen('MainTabs');
        setActiveTab('Reservations');
      }}]
    );
  };

  const handleUpdateReservationStatus = (resId, newStatus) => {
    setMyReservations(myReservations.map(res => 
      res.id === resId ? { ...res, status: newStatus.toLowerCase() } : res
    ));
  };

  const handleClientCancelReservation = (resId) => {
    Alert.alert(
      "Cancelar Reserva ✕",
      "Tens a certeza que desejas cancelar esta reserva?",
      [
        { text: "Voltar", style: "cancel" },
        { text: "Sim, Cancelar", style: "destructive", onPress: () => {
          handleUpdateReservationStatus(resId, 'cancelado');
          setActiveStatusTab('cancelado'); 
          Alert.alert("Cancelada", "A tua reserva foi cancelada com sucesso.");
        }}
      ]
    );
  };

  const handleAdminAddBike = () => {
    if (!adminName || !adminPrice || !adminDesc) {
      Alert.alert("Erro", "Por favor preenche os campos obrigatórios.");
      return;
    }

    const novaBike = {
      id: `bike-${Date.now()}`,
      name: adminName,
      type: adminType,
      price: adminPrice.includes('CVE') ? adminPrice : `${adminPrice} CVE/dia`,
      battery: adminType === 'Elétrica' || adminType === 'Trotinete' ? (adminBattery ? adminBattery : '80% (40km)') : 'Manual',
      icon: adminIcon,
      desc: adminDesc
    };
    setBikesData([novaBike, ...bikesData]);
    setAdminName(''); setAdminPrice(''); setAdminBattery(''); setAdminDesc('');
    Alert.alert("Sucesso!", "Nova bicicleta adicionada.", [{ text: "OK", onPress: () => setActiveTab('Home') }]);
  };

  const openEditModal = (bike) => {
    setBikeBeingEdited(bike);
    setEditName(bike.name);
    setEditPrice(bike.price.replace(' CVE/dia', '').replace('.', ''));
    setIsEditModalVisible(true);
  };

  const handleSaveBikeEdit = () => {
    if (!editName || !editPrice) { return; }
    let precoFormatado = editPrice.includes('CVE') ? editPrice : `${Number(editPrice).toLocaleString('pt-PT')} CVE/dia`;
    setBikesData(bikesData.map(bike => bike.id === bikeBeingEdited.id ? { ...bike, name: editName, price: precoFormatado } : bike));
    setIsEditModalVisible(false);
    setBikeBeingEdited(null);
  };

  const filteredBikes = bikesData.filter(bike => 
    bike.name.toLowerCase().includes(searchQuery.toLowerCase()) || bike.type.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const filteredReservations = myReservations.filter(res => res.status.toLowerCase() === activeStatusTab.toLowerCase());

  const getStatusStyle = (status) => {
    const sLower = status ? status.toLowerCase() : 'pendente';
    switch(sLower) {
      case 'ativa': return { bg: theme.infoBg, tx: theme.info, label: 'Ativa' };
      case 'pendente': return { bg: theme.warningBg, tx: theme.warning, label: 'Pendente' };
      case 'aprovado': return { bg: theme.successBg, tx: theme.success, label: 'Aprovado' };
      case 'concluido': return { bg: theme.border, tx: theme.textSecondary, label: 'Concluído' };
      case 'cancelado': return { bg: theme.dangerBg, tx: theme.danger, label: 'Cancelado' };
      default: return { bg: theme.card, tx: theme.text, label: status };
    }
  };

  const RenderBottomNavigation = () => (
    <View style={[s.tabBarContainer, { backgroundColor: theme.card, borderTopColor: theme.border }]}>
      <TouchableOpacity onPress={() => setActiveTab('Home')} style={s.tabBarItem}>
        <Text style={[s.tabBarIcon, { color: activeTab === 'Home' ? theme.primary : theme.textMuted }]}>🏠</Text>
        <Text style={[s.tabBarLabel, { color: activeTab === 'Home' ? theme.primary : theme.textSecondary }]}>Início</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setActiveTab('Bikes')} style={s.tabBarItem}>
        <Text style={[s.tabBarIcon, { color: activeTab === 'Bikes' ? theme.primary : theme.textMuted }]}>🚲</Text>
        <Text style={[s.tabBarLabel, { color: activeTab === 'Bikes' ? theme.primary : theme.textSecondary }]}>Bicicletas</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setActiveTab('Reservations')} style={s.tabBarItem}>
        <Text style={[s.tabBarIcon, { color: activeTab === 'Reservations' ? theme.primary : theme.textMuted }]}>📅</Text>
        <Text style={[s.tabBarLabel, { color: activeTab === 'Reservations' ? theme.primary : theme.textSecondary }]}>Reservas</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => setActiveTab('Admin')} style={s.tabBarItem}>
        <Text style={[s.tabBarIcon, { color: activeTab === 'Admin' ? theme.primary : theme.textMuted }]}>🛠️</Text>
        <Text style={[s.tabBarLabel, { color: activeTab === 'Admin' ? theme.primary : theme.textSecondary }]}>Admin</Text>
      </TouchableOpacity>
    </View>
  );

  /* --- FLUXOS DE AUTENTICAÇÃO ANTES DAS ABAS PRINCIPAIS --- */
  if (currentScreen === 'Splash') {
    return (
      <View style={[s.container, { backgroundColor: theme.background }]}>
        <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} />
        <View style={s.logoArea}>
          <View style={[s.logoBox, { backgroundColor: theme.card }]}><Text style={s.logoIcon}>🚲</Text></View>
          <Text style={[s.logoTitle, { color: theme.text }]}>Rent-a-<Text style={{ color: theme.primary }}>Bike</Text></Text>
          <Text style={[s.tagline, { color: theme.textSecondary }]}>Explora a ilha de bicicleta.{'\n'}Reserva online, parte à aventura.</Text>
        </View>
        <View style={[s.illustration, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <Text style={s.moon}>{isDarkMode ? "🌙" : "☀️"}</Text>
          <Text style={s.bike}>🚲</Text>
          <Text style={{ color: theme.textMuted, fontSize: 13, marginTop: 12 }}>A tua próxima aventura começa no Mindelo</Text>
        </View>
        <View style={s.buttons}>
          <TouchableOpacity style={[s.btnPrimary, { backgroundColor: theme.primary }]} onPress={() => setCurrentScreen('Login')}><Text style={s.btnPrimaryText}>Entrar</Text></TouchableOpacity>
          <TouchableOpacity style={[s.btnSecondary, { borderColor: theme.primary }]} onPress={() => setCurrentScreen('Register')}><Text style={{ color: theme.primary, fontSize: 16, fontWeight: '600' }}>Criar conta</Text></TouchableOpacity>
        </View>
      </View>
    );
  }

  if (currentScreen === 'Login') {
    return (
      <View style={[s.container, { backgroundColor: theme.background }]}>
        <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} />
        <TouchableOpacity onPress={() => setCurrentScreen('Splash')} style={s.backBtn}><Text style={{ color: theme.textSecondary, fontSize: 24 }}>←</Text></TouchableOpacity>
        <Text style={[s.title, { color: theme.text }]}>Bem-vindo de volta! 👋</Text>
        <Text style={[s.subtitle, { color: theme.textSecondary }]}>Introduz as tuas credenciais para aceder</Text>
        <Text style={[s.label, { color: theme.textSecondary }]}>E-MAIL</Text>
        <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} placeholder="exemplo@email.com" placeholderTextColor={theme.textMuted} value={email} onChangeText={setEmail} autoCapitalize="none" />
        <Text style={[s.label, { color: theme.textSecondary, marginTop: 16 }]}>PALAVRA-PASSE</Text>
        <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text, marginBottom: 32 }]} placeholder="••••••••" placeholderTextColor={theme.textMuted} value={password} onChangeText={setPassword} secureTextEntry />
        
        {/* Aciona a função handleLogin agora */}
        <TouchableOpacity style={[s.btnPrimary, { backgroundColor: theme.primary }]} onPress={handleLogin}><Text style={s.btnPrimaryText}>Iniciar Sessão</Text></TouchableOpacity>
      </View>
    );
  }

  if (currentScreen === 'Register') {
    return (
      <ScrollView style={{ backgroundColor: theme.background }} contentContainerStyle={s.containerScroll}>
        <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} />
        <TouchableOpacity onPress={() => setCurrentScreen('Login')} style={s.backBtn}><Text style={{ color: theme.textSecondary, fontSize: 24 }}>←</Text></TouchableOpacity>
        <Text style={[s.title, { color: theme.text }]}>Criar conta 🎉</Text>
        <Text style={[s.subtitle, { color: theme.textSecondary }]}>Regista-te para alugar bicicletas</Text>
        {error !== '' && <View style={[s.errorBox, { borderColor: theme.danger }]}><Text style={{ color: theme.danger }}>{error}</Text></View>}
        <View style={s.row}>
          <View style={s.half}>
            <Text style={[s.label, { color: theme.textSecondary }]}>NOME</Text>
            <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} value={nome} onChangeText={setNome} />
          </View>
          <View style={[s.half, { marginLeft: 10 }]}>
            <Text style={[s.label, { color: theme.textSecondary }]}>APELIDO</Text>
            <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} value={apelido} onChangeText={setApelido} />
          </View>
        </View>
        <Text style={[s.label, { color: theme.textSecondary, marginTop: 14 }]}>E-MAIL</Text>
        <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} value={email} onChangeText={setEmail} autoCapitalize="none" />
        <Text style={[s.label, { color: theme.textSecondary, marginTop: 14 }]}>PALAVRA-PASSE</Text>
        <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} value={password} onChangeText={setPassword} secureTextEntry />
        <Text style={[s.label, { color: theme.textSecondary, marginTop: 14 }]}>CONFIRMAR PALAVRA-PASSE</Text>
        <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text, marginBottom: 24 }]} value={confirmPass} onChangeText={setConfirmPass} secureTextEntry />
        <TouchableOpacity style={[s.btnPrimary, { backgroundColor: theme.primary }]} onPress={handleRegister}><Text style={s.btnPrimaryText}>Criar conta</Text></TouchableOpacity>
      </ScrollView>
    );
  }

  if (currentScreen === 'BikeDetail' && selectedBike) {
    return (
      <View style={[s.detailContainer, { backgroundColor: theme.background }]}>
        <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} />
        <View style={s.detailHeader}>
          <TouchableOpacity onPress={() => setCurrentScreen('MainTabs')} style={s.backBtnDetail}><Text style={{ color: theme.text, fontSize: 16 }}>← Voltar</Text></TouchableOpacity>
          <Text style={[s.headerTitle, { color: theme.text }]}>Detalhes</Text>
          <View style={s.headerSpacer} />
        </View>
        <View style={[s.detailHero, { backgroundColor: theme.card, borderColor: theme.border }]}><Text style={s.detailLargeIcon}>{selectedBike.icon}</Text></View>
        <ScrollView contentContainerStyle={s.detailInfoScroll} showsVerticalScrollIndicator={false}>
          <View style={s.detailMetaRow}>
            <Text style={[s.detailBadge, { backgroundColor: theme.border, color: theme.primary }]}>{selectedBike.type}</Text>
            {selectedBike.battery !== 'Manual' && <Text style={[s.detailBadge, { backgroundColor: theme.successBg, color: theme.success }]}>🔋 {selectedBike.battery}</Text>}
          </View>
          <Text style={[s.detailName, { color: theme.text }]}>{selectedBike.name}</Text>
          <Text style={[s.detailPrice, { color: theme.primary }]}>{selectedBike.price}</Text>
          <Text style={[s.sectionTitle, { color: theme.text, marginTop: 10 }]}>Selecionar Data de Aluguer (Junho 2026)</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.calendarScrollRow}>
            {CALENDAR_DAYS.map((item) => {
              const isSelected = item.id === selectedDayId;
              return (
                <TouchableOpacity key={item.id} onPress={() => setSelectedDayId(item.id)} style={[s.calendarCard, { backgroundColor: isSelected ? theme.primary : theme.card, borderColor: isSelected ? theme.primary : theme.border }]}>
                  <Text style={[s.calendarWeekday, { color: isSelected ? '#fff' : theme.textSecondary }]}>{item.weekday}</Text>
                  <Text style={[s.calendarDayNum, { color: isSelected ? '#fff' : theme.text }]}>{item.dayNum}</Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
          <Text style={[s.detailDescTitle, { color: theme.text, marginTop: 24 }]}>Descrição</Text>
          <Text style={[s.detailDescText, { color: theme.textSecondary }]}>{selectedBike.desc}</Text>
        </ScrollView>
        <View style={[s.footerContainer, { borderTopColor: theme.border, backgroundColor: theme.background }]}>
          <TouchableOpacity style={[s.btnPrimary, { backgroundColor: theme.primary }]} onPress={handleConfirmReservation}>
            <Text style={s.btnPrimaryText}>Confirmar Aluguer</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  /* --- 5. SE ESTIVER LOGADO (MainTabs) --- */
  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={theme.background} />
      
      {/* 1. ABA INÍCIO */}
      {activeTab === 'Home' && (
        <View style={[s.homeContainer, { flex: 1 }]}>
          <View style={s.homeHeader}>
            <View>
              <Text style={[s.homeWelcome, { color: theme.textSecondary }]}>Olá, Explorador 👋</Text>
              <Text style={[s.homeTitle, { color: theme.text }]}>Escolha a sua Bike</Text>
            </View>
            
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity onPress={() => setIsDarkMode(!isDarkMode)} style={[s.logoutBadge, { backgroundColor: theme.card }]}>
                <Text style={{ fontSize: 16 }}>{isDarkMode ? "☀️" : "🌙"}</Text>
              </TouchableOpacity>
              {/* Botão de Sair alterado para acionar o handleLogout */}
              <TouchableOpacity onPress={handleLogout} style={[s.logoutBadge, { backgroundColor: theme.card }]}>
                <Text style={{ fontSize: 16 }}>⎋</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[s.searchContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={s.searchIcon}>🔍</Text>
            <TextInput style={[s.searchInput, { color: theme.text }]} placeholder="Pesquisar..." placeholderTextColor={theme.textMuted} value={searchQuery} onChangeText={setSearchQuery} />
          </View>

          <FlatList
            data={filteredBikes}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 120 }}
            renderItem={({ item }) => (
              <TouchableOpacity style={[s.bikeCard, { backgroundColor: theme.card, borderColor: theme.border }]} onPress={() => openBikeDetails(item)}>
                <View style={s.bikeIconArea}><Text style={s.bikeItemIcon}>{item.icon}</Text></View>
                <View style={s.bikeDetails}>
                  <Text style={[s.bikeName, { color: theme.text }]}>{item.name}</Text>
                  <Text style={[s.bikeType, { color: theme.textSecondary }]}>{item.type}</Text>
                  <View style={s.bikeMeta}>
                    <Text style={[s.bikePrice, { color: theme.primary }]}>{item.price}</Text>
                    <Text style={[s.bikeBattery, { color: item.battery === 'Manual' ? theme.textMuted : theme.success }]}>{item.battery}</Text>
                  </View>
                </View>
                <View style={[s.arrowBtn, { backgroundColor: theme.border }]}><Text style={{ color: theme.text }}>→</Text></View>
              </TouchableOpacity>
            )}
          />
        </View>
      )}

      {/* 2. ABA BICICLETAS */}
      {activeTab === 'Bikes' && (
        <View style={[s.homeContainer, { flex: 1 }]}>
          <View style={{ marginBottom: 16 }}><Text style={[s.homeWelcome, { color: theme.textSecondary }]}>Catálogo Completo</Text><Text style={[s.homeTitle, { color: theme.text }]}>Frota Disponível</Text></View>
          <FlatList
            data={bikesData}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingBottom: 120 }}
            renderItem={({ item }) => (
              <View style={[s.bikeCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <TouchableOpacity style={[s.row, { flex: 1 }]} onPress={() => openBikeDetails(item)}>
                  <View style={s.bikeIconArea}><Text style={s.bikeItemIcon}>{item.icon}</Text></View>
                  <View style={s.bikeDetails}>
                    <Text style={[s.bikeName, { color: theme.text }]}>{item.name}</Text>
                    <Text style={[s.bikeType, { color: theme.textSecondary }]}>{item.type}</Text>
                    <Text style={[s.bikePrice, { color: theme.primary, marginTop: 4 }]}>{item.price}</Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity style={[s.actionEditBtn, { backgroundColor: theme.border }]} onPress={() => openEditModal(item)}><Text style={{ color: theme.warning }}>⚙️ Gerir</Text></TouchableOpacity>
              </View>
            )}
          />
        </View>
      )}

      {/* 3. ABA RESERVAS */}
      {activeTab === 'Reservations' && (
        <View style={{ flex: 1, paddingTop: 50 }}>
          <View style={{ paddingHorizontal: 20, marginBottom: 16 }}><Text style={[s.homeTitle, { color: theme.text }]}>Minhas Reservas</Text></View>
          <View style={s.tabsWrapper}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.tabsScroll}>
              {[
                { key: 'pendente', label: 'Pendentes ⏳' },
                { key: 'aprovado', label: 'Aprovadas ✅' },
                { key: 'ativa', label: 'Ativas 🚲' },
                { key: 'concluido', label: 'Concluídas 🏁' },
                { key: 'cancelado', label: 'Canceladas ✕' }
              ].map((tab) => {
                const isTabSelected = activeStatusTab.toLowerCase() === tab.key.toLowerCase();
                return (
                  <TouchableOpacity key={tab.key} onPress={() => setActiveStatusTab(tab.key)} style={[s.tabButton, { backgroundColor: isTabSelected ? theme.primary : theme.card, borderColor: theme.border }]}>
                    <Text style={[s.tabButtonText, { color: isTabSelected ? '#fff' : theme.textSecondary }]}>{tab.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>
          <FlatList
            data={filteredReservations}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 120 }}
            ListEmptyComponent={<View style={s.emptyState}><Text style={{ fontSize: 32, marginBottom: 8 }}>📂</Text><Text style={{ color: theme.textSecondary }}>Nenhuma reserva aqui.</Text></View>}
            renderItem={({ item }) => {
              const statusStyle = getStatusStyle(item.status);
              const podeCancelar = item.status === 'pendente' || item.status === 'aprovado';
              return (
                <View style={[s.sCardContainer, { backgroundColor: theme.card, borderColor: theme.border }]}>
                  <View style={s.resCardMain}>
                    <View style={s.resIconBox}><Text style={{ fontSize: 24 }}>{item.icon}</Text></View>
                    <View style={s.resInfo}>
                      <Text style={[s.resTitle, { color: theme.text }]}>{item.name}</Text>
                      <Text style={[s.resDate, { color: theme.textSecondary }]}>Dia: {item.date}</Text>
                      <Text style={[s.resPrice, { color: theme.primary }]}>{item.price}</Text>
                    </View>
                    <View style={[s.statusBadge, { backgroundColor: statusStyle.bg }]}>
                      <Text style={[s.statusBadgeText, { color: statusStyle.tx }]}>{statusStyle.label}</Text>
                    </View>
                  </View>
                  {podeCancelar && (
                    <TouchableOpacity style={[s.clientCancelBtn, { borderTopColor: theme.border }]} onPress={() => handleClientCancelReservation(item.id)}>
                      <Text style={{ color: theme.danger, fontWeight: '600', fontSize: 12 }}>✕ Cancelar Reserva</Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            }}
          />
        </View>
      )}

      {/* 4. ABA ADMIN */}
      {activeTab === 'Admin' && (
        <View style={{ flex: 1 }}>
          <ScrollView style={{ flex: 1, paddingTop: 40, paddingHorizontal: 20 }} contentContainerStyle={{ paddingBottom: 160 }} showsVerticalScrollIndicator={false}>
            <View style={{ marginBottom: 16 }}><Text style={[s.homeWelcome, { color: theme.warning }]}>Painel Supervisor Geral 🛠️</Text><Text style={[s.homeTitle, { color: theme.text }]}>Nova Bicicleta</Text></View>
            
            <Text style={[s.label, { color: theme.textSecondary }]}>NOME DA BICICLETA *</Text>
            <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text, marginBottom: 12 }]} placeholder="Ex: BMX Radical Pro" placeholderTextColor={theme.textMuted} value={adminName} onChangeText={setAdminName} />

            <Text style={[s.label, { color: theme.textSecondary }]}>CATEGORIA / TIPO</Text>
            <View style={[s.row, { gap: 6, marginBottom: 12 }]}>
              {['Elétrica', 'Montanha', 'Urbana', 'Trotinete'].map((t) => (
                <TouchableOpacity key={t} onPress={() => { setAdminType(t); if(t==='Montanha'||t==='Urbana') setAdminIcon('🚲'); else if(t==='Trotinete') setAdminIcon('🛴'); else setAdminIcon('⚡'); }} style={[s.tabButton, { flex: 1, paddingHorizontal: 4, alignItems: 'center', backgroundColor: adminType === t ? theme.primary : theme.card, borderColor: theme.border }]}>
                  <Text style={{ color: adminType === t ? '#fff' : theme.text, fontSize: 10, fontWeight: '600' }}>{t}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={[s.row, { gap: 10, marginBottom: 12 }]}>
              <View style={s.half}>
                <Text style={[s.label, { color: theme.textSecondary }]}>PREÇO / DIA (CVE) *</Text>
                <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} placeholder="Ex: 1500" placeholderTextColor={theme.textMuted} keyboardType="numeric" value={adminPrice} onChangeText={setAdminPrice} />
              </View>
              <View style={s.half}>
                <Text style={[s.label, { color: theme.textSecondary }]}>AUTONOMIA / BATERIA</Text>
                <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text }]} placeholder="Manual" placeholderTextColor={theme.textMuted} editable={adminType==='Elétrica'||adminType==='Trotinete'} value={adminBattery} onChangeText={setAdminBattery} />
              </View>
            </View>

            <Text style={[s.label, { color: theme.textSecondary }]}>DESCRIÇÃO DETALHADA *</Text>
            <TextInput style={[s.input, { backgroundColor: theme.card, borderColor: theme.border, color: theme.text, height: 60, textAlignVertical: 'top' }]} placeholder="Especificações..." placeholderTextColor={theme.textMuted} multiline value={adminDesc} onChangeText={setAdminDesc} />

            <TouchableOpacity style={[s.btnPrimary, { backgroundColor: theme.success, marginTop: 14, height: 46 }]} onPress={handleAdminAddBike}>
              <Text style={s.btnPrimaryText}>🚀 Publicar no Catálogo</Text>
            </TouchableOpacity>

            <Text style={[s.sectionTitle, { color: theme.text, marginTop: 28, marginBottom: 12 }]}>📋 Aprovação de Reservas ({myReservations.filter(r => r.status !== 'cancelado' && r.status !== 'concluido').length})</Text>
            {myReservations.map((res) => {
              const currentStatus = getStatusStyle(res.status);
              const resStatusLower = res.status ? res.status.toLowerCase() : 'pendente';
              
              if(resStatusLower === 'cancelado' || resStatusLower === 'concluido') return null;
              return (
                <View key={res.id} style={[s.adminResCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                  <View style={s.row}>
                    <Text style={{ fontSize: 22, marginRight: 8 }}>{res.icon}</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={{ color: theme.text, fontSize: 14, fontWeight: '600' }}>{res.name}</Text>
                      <Text style={{ color: theme.textSecondary, fontSize: 11 }}>{res.date} • {res.price}</Text>
                    </View>
                    <View style={[s.statusBadge, { backgroundColor: currentStatus.bg }]}><Text style={{ color: currentStatus.tx, fontSize: 10, fontWeight: 'bold' }}>{currentStatus.label}</Text></View>
                  </View>

                  <View style={s.adminActionRow}>
                    {resStatusLower === 'pendente' && (
                      <TouchableOpacity style={[s.adminActionBtn, { backgroundColor: theme.successBg }]} onPress={() => { handleUpdateReservationStatus(res.id, 'aprovado'); Alert.alert("Sucesso", "Reserva aprovada."); }}>
                        <Text style={{ color: theme.success, fontSize: 11, fontWeight: '600' }}>✓ Aceitar</Text>
                      </TouchableOpacity>
                    )}
                    {resStatusLower === 'aprovado' && (
                      <TouchableOpacity style={[s.adminActionBtn, { backgroundColor: theme.infoBg }]} onPress={() => { handleUpdateReservationStatus(res.id, 'ativa'); Alert.alert("Sucesso", "Bike entregue ao cliente."); }}>
                        <Text style={{ color: theme.info, fontSize: 11, fontWeight: '600' }}>🚲 Entregar Bike</Text>
                      </TouchableOpacity>
                    )}
                    {resStatusLower === 'ativa' && (
                      <TouchableOpacity style={[s.adminActionBtn, { backgroundColor: theme.border }]} onPress={() => { handleUpdateReservationStatus(res.id, 'concluido'); Alert.alert("Sucesso", "Aluguer concluído."); }}>
                        <Text style={{ color: theme.textSecondary, fontSize: 11, fontWeight: '600' }}>🏁 Concluir</Text>
                      </TouchableOpacity>
                    )}
                    {resStatusLower === 'pendente' && (
                      <TouchableOpacity style={[s.adminActionBtn, { backgroundColor: theme.dangerBg }]} onPress={() => { handleUpdateReservationStatus(res.id, 'cancelado'); Alert.alert("Sucesso", "Reserva recusada."); }}>
                        <Text style={{ color: theme.danger, fontSize: 11, fontWeight: '600' }}>✕ Recusar</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                </View>
              );
            })}

            <Text style={[s.sectionTitle, { color: theme.text, marginTop: 24, marginBottom: 10 }]}>Gestão da Frota ({bikesData.length})</Text>
            {bikesData.map((bike) => (
              <View key={bike.id} style={[s.miniRowItem, { backgroundColor: theme.card, borderColor: theme.border }]}>
                <Text style={{ fontSize: 18, marginRight: 8 }}>{bike.icon}</Text>
                <View style={{ flex: 1 }}><Text style={{ color: theme.text, fontSize: 14, fontWeight: '600' }} numberOfLines={1}>{bike.name}</Text></View>
                <TouchableOpacity style={[s.smallActionBtn, { borderColor: theme.warning }]} onPress={() => openEditModal(bike)}><Text style={{ color: theme.warning, fontSize: 11 }}>Editar</Text></TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      )}

      {/* MODAL EDIT */}
      <Modal animationType="slide" transparent={true} visible={isEditModalVisible}>
        <View style={s.modalOverlay}>
          <View style={[s.modalContent, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[s.title, { color: theme.text, textAlign: 'center', marginBottom: 16 }]}>⚙️ Editar Bicicleta</Text>
            <Text style={[s.label, { color: theme.textSecondary }]}>NOME DA BIKE</Text>
            <TextInput style={[s.input, { backgroundColor: theme.background, borderColor: theme.border, color: theme.text, marginBottom: 14 }]} value={editName} onChangeText={setEditName} />
            <Text style={[s.label, { color: theme.textSecondary }]}>PREÇO POR DIA</Text>
            <TextInput style={[s.input, { backgroundColor: theme.background, borderColor: theme.border, color: theme.text, marginBottom: 20 }]} keyboardType="numeric" value={editPrice} onChangeText={setEditPrice} />
            <View style={[s.row, { gap: 10 }]}>
              <TouchableOpacity style={[s.btnPrimary, { flex: 1, backgroundColor: theme.border }]} onPress={() => setIsEditModalVisible(false)}><Text style={{ color: theme.text }}>Voltar</Text></TouchableOpacity>
              <TouchableOpacity style={[s.btnPrimary, { flex: 1, backgroundColor: theme.primary }]} onPress={handleSaveBikeEdit}><Text style={{ color: '#fff' }}>Gravar</Text></TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <RenderBottomNavigation />
    </View>
  );
}

const s = StyleSheet.create({
  container: { flex: 1, paddingHorizontal: 24, paddingTop: 60, paddingBottom: 30 },
  containerScroll: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 40 },
  logoArea: { alignItems: 'center', marginBottom: 28 },
  logoBox: { width: 72, height: 72, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 14 },
  logoIcon: { fontSize: 36 },
  logoTitle: { fontSize: 28, fontWeight: '700', marginBottom: 8 },
  tagline: { fontSize: 14, textAlign: 'center', lineHeight: 22 },
  illustration: { flex: 1, borderRadius: 24, borderWidth: 1, alignItems: 'center', justifyContent: 'center', marginBottom: 28, position: 'relative' },
  moon: { fontSize: 48, position: 'absolute', top: 24, right: 32 },
  bike: { fontSize: 90 },
  buttons: { gap: 12, marginBottom: 20 },
  btnPrimary: { height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  btnPrimaryText: { color: '#fff', fontSize: 15, fontWeight: '600' },
  btnSecondary: { height: 52, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5 },
  backBtn: { marginBottom: 20, width: 40, height: 40, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '700', marginBottom: 8 },
  subtitle: { fontSize: 14, marginBottom: 24, lineHeight: 22 },
  label: { fontSize: 11, fontWeight: '600', letterSpacing: 0.8, marginBottom: 6 },
  input: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, fontSize: 14 },
  row: { flexDirection: 'row', alignItems: 'center' },
  half: { flex: 1 },
  errorBox: { borderWidth: 1, borderRadius: 8, padding: 10, marginBottom: 14 },

  homeContainer: { flex: 1, paddingHorizontal: 20, paddingTop: 45 },
  homeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  homeWelcome: { fontSize: 14, fontWeight: '500' },
  homeTitle: { fontSize: 24, fontWeight: '700', marginTop: 2 },
  logoutBadge: { width: 42, height: 42, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  searchContainer: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 12, paddingHorizontal: 10, height: 44, marginBottom: 16 },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 14, paddingVertical: 6 },
  bikeCard: { flexDirection: 'row', borderRadius: 18, borderWidth: 1, padding: 12, marginBottom: 12, alignItems: 'center' },
  bikeIconArea: { width: 56, height: 56, borderRadius: 14, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  bikeItemIcon: { fontSize: 28 },
  bikeDetails: { flex: 1, gap: 2 },
  bikeName: { fontSize: 15, fontWeight: '600' },
  bikeType: { fontSize: 12, fontWeight: '400' },
  bikeMeta: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 4 },
  bikePrice: { fontSize: 13, fontWeight: '600' },
  bikeBattery: { fontSize: 11, fontWeight: '500' },
  arrowBtn: { width: 32, height: 32, borderRadius: 10, alignItems: 'center', justifyContent: 'center', marginLeft: 8 },

  detailContainer: { flex: 1, paddingTop: 50 },
  detailHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginBottom: 16 },
  backBtnDetail: { width: 80 },
  headerTitle: { fontSize: 16, fontWeight: '600' },
  headerSpacer: { width: 80 },
  detailHero: { height: 140, borderRadius: 24, borderWidth: 1, marginHorizontal: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 16 },
  detailLargeIcon: { fontSize: 60 },
  detailInfoScroll: { paddingHorizontal: 20, paddingBottom: 120 },
  detailMetaRow: { flexDirection: 'row', gap: 8, marginBottom: 12 },
  detailBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8, fontSize: 12, fontWeight: '600' },
  detailName: { fontSize: 24, fontWeight: '700', marginBottom: 6 },
  detailPrice: { fontSize: 20, fontWeight: '600', marginBottom: 16 },
  sectionTitle: { fontSize: 15, fontWeight: '600' },
  calendarScrollRow: { gap: 10, paddingRight: 30, paddingLeft: 2 },
  calendarCard: { width: 54, height: 70, borderRadius: 12, borderWidth: 1, alignItems: 'center', justifyContent: 'center', gap: 2 },
  calendarWeekday: { fontSize: 10, fontWeight: '600', letterSpacing: 0.5 },
  calendarDayNum: { fontSize: 16, fontWeight: '700' },
  detailDescTitle: { fontSize: 15, fontWeight: '600', marginBottom: 6 },
  detailDescText: { fontSize: 14, lineHeight: 22, marginBottom: 20 },
  footerContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, paddingHorizontal: 20, paddingVertical: 16, borderTopWidth: 0.5 },

  tabsWrapper: { height: 44, marginBottom: 14 },
  tabsScroll: { paddingHorizontal: 20, gap: 10, alignItems: 'center' },
  tabButton: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1 },
  tabButtonText: { fontSize: 13, fontWeight: '600' },
  
  sCardContainer: { borderRadius: 16, borderWidth: 1, marginBottom: 12, overflow: 'hidden' },
  resCardMain: { flexDirection: 'row', padding: 14, alignItems: 'center' },
  resIconBox: { width: 48, height: 48, borderRadius: 12, backgroundColor: '#1c1c3d', alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  resInfo: { flex: 1, gap: 2 },
  resTitle: { fontSize: 15, fontWeight: '600' },
  resDate: { fontSize: 12 },
  resPrice: { fontSize: 13, fontWeight: '600', marginTop: 2 },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8 },
  statusBadgeText: { fontSize: 11, fontWeight: '600' },
  emptyState: { alignItems: 'center', justifyContent: 'center', marginTop: 40, paddingHorizontal: 40 },
  clientCancelBtn: { borderTopWidth: 0.5, paddingVertical: 10, alignItems: 'center', justifyContent: 'center' },

  tabBarContainer: { position: 'absolute', bottom: 0, left: 0, right: 0, height: 64, flexDirection: 'row', borderTopWidth: 1, justifyContent: 'space-around', alignItems: 'center', paddingBottom: 4 },
  tabBarItem: { alignItems: 'center', justifyContent: 'center', flex: 1, height: '100%' },
  tabBarIcon: { fontSize: 20, marginBottom: 2 },
  tabBarLabel: { fontSize: 11, fontWeight: '600' },

  actionEditBtn: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, justifyContent: 'center' },
  miniRowItem: { flexDirection: 'row', alignItems: 'center', padding: 10, borderRadius: 12, borderWidth: 1, marginBottom: 8 },
  smallActionBtn: { borderWidth: 1, paddingVertical: 4, paddingHorizontal: 10, borderRadius: 8 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.75)', justifyContent: 'center', padding: 24 },
  modalContent: { borderRadius: 20, borderWidth: 1, padding: 20 },

  adminResCard: { padding: 12, borderRadius: 14, borderWidth: 1, marginBottom: 10 },
  adminActionRow: { flexDirection: 'row', gap: 8, marginTop: 10, borderTopWidth: 0.5, borderTopColor: '#2a2a4a', paddingTop: 8 },
  adminActionBtn: { flex: 1, paddingVertical: 6, borderRadius: 8, alignItems: 'center', justifyContent: 'center' }
});

AppRegistry.registerComponent(appName, () => AppDeEmergencia);