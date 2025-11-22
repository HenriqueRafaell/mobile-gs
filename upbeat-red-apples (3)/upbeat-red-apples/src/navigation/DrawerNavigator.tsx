import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { TabNavigator } from './TabNavigator';
import { AssessmentScreen } from '../screens/Course/AssessmentScreen';
import { colors } from '../styles/colors';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { AuthService } from '../services/AuthService';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = ({ navigation }: any) => {
  const handleLogout = async () => {
    await AuthService.logout();
    navigation.replace('Auth');
  };

  return (
    <View style={drawerStyles.container}>
      <View style={drawerStyles.header}>
        <Text style={drawerStyles.logo}>🚀</Text>
        <Text style={drawerStyles.title}>SkillUpPlus 2030+</Text>
      </View>

      <View style={drawerStyles.menu}>
        <TouchableOpacity
          style={drawerStyles.menuItem}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={drawerStyles.menuIcon}>🏠</Text>
          <Text style={drawerStyles.menuText}>Início</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={drawerStyles.menuItem}
          onPress={() => navigation.navigate('Assessment')}
        >
          <Text style={drawerStyles.menuIcon}>✅</Text>
          <Text style={drawerStyles.menuText}>Avaliação</Text>
        </TouchableOpacity>

        <View style={drawerStyles.divider} />

        <TouchableOpacity
          style={drawerStyles.menuItem}
          onPress={() => {}}
        >
          <Text style={drawerStyles.menuIcon}>⚙️</Text>
          <Text style={drawerStyles.menuText}>Configurações</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={drawerStyles.menuItem}
          onPress={() => {}}
        >
          <Text style={drawerStyles.menuIcon}>❓</Text>
          <Text style={drawerStyles.menuText}>Ajuda</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={drawerStyles.menuItem}
          onPress={handleLogout}
        >
          <Text style={drawerStyles.menuIcon}>🚪</Text>
          <Text style={drawerStyles.menuText}>Sair</Text>
        </TouchableOpacity>
      </View>

      <View style={drawerStyles.footer}>
        <Text style={drawerStyles.footerText}>Versão 1.0.0</Text>
        <Text style={drawerStyles.footerText}>FIAP Global Solution 2025.2</Text>
      </View>
    </View>
  );
};

const drawerStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.primary,
    padding: 24,
    paddingTop: 60,
    alignItems: 'center',
  },
  logo: {
    fontSize: 48,
    marginBottom: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  menu: {
    flex: 1,
    padding: 16,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginBottom: 4,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  menuText: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginVertical: 16,
  },
  footer: {
    padding: 16,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  footerText: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: 4,
  },
});

export const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerStyle: {
          width: 280,
        },
      }}
    >
      <Drawer.Screen name="MainTabs" component={TabNavigator} />
      <Drawer.Screen name="Assessment" component={AssessmentScreen} />
    </Drawer.Navigator>
  );
};