import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { AuthService } from '../../services/AuthService';
import { CustomButton } from '../../components/CustomButton';
import { colors } from '../../styles/colors';
// import { validation } from '../../utils/validation'; // Comentei para teste, pode descomentar depois

export const LoginScreen = ({ navigation }: any) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    console.log('Botão Entrar pressionado');

    // Validações simplificadas para teste
    if (!email || !password) {
      Alert.alert('Erro', 'Preencha todos os campos');
      return;
    }

    setLoading(true);

    try {
      console.log('Chamando AuthService.login...');
      const user = await AuthService.login(email, password);
      console.log('Resultado do login:', user);
      
      if (user) {
        console.log('Navegando para Main...');
        navigation.replace('Main');
      } else {
        Alert.alert('Erro', 'Email ou senha incorretos');
      }
    } catch (error) {
      console.error('Erro no LoginScreen:', error);
      Alert.alert('Erro', 'Ocorreu um erro ao fazer login');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={styles.logo}>🚀</Text>
          <Text style={styles.title}>SkillUpPlus 2030+</Text>
          <Text style={styles.subtitle}>
            Requalificação profissional para o futuro
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="seu@email.com"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>Senha</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
          />

          <CustomButton
            title="Entrar"
            onPress={handleLogin}
            loading={loading}
          />

          <CustomButton
            title="Criar Conta"
            onPress={() => navigation.navigate('Register')}
            variant="outline"
          />
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Alinhado aos ODS 4, 8, 9 e 10 da ONU
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background || '#fff', // Fallback caso colors.background seja undefined
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    fontSize: 64,
    marginBottom: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary || '#000',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textLight || '#666',
    textAlign: 'center',
  },
  form: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text || '#333',
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    backgroundColor: colors.card || '#f5f5f5',
    borderWidth: 1,
    borderColor: colors.border || '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 8,
  },
  footer: {
    alignItems: 'center',
    marginTop: 20,
  },
  footerText: {
    fontSize: 12,
    color: colors.textLight || '#666',
    textAlign: 'center',
  },
});