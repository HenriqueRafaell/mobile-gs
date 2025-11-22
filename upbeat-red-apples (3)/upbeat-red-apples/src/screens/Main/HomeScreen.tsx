import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { StorageService } from '../../services/StorageService';
import { User } from '../../models/User';
import { colors } from '../../styles/colors';
import { ProgressBar } from '../../components/ProgressBar';

export const HomeScreen = ({ navigation }: any) => {
  const [user, setUser] = useState<User | null>(null);
  const [todayStreak, setTodayStreak] = useState(7);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const currentUser = await StorageService.getCurrentUser();
    setUser(currentUser);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Olá, {user?.name?.split(' ')[0] || 'Usuário'}! 👋</Text>
        <Text style={styles.subtitle}>Continue sua jornada de aprendizado</Text>
      </View>

      {/* Card de Streak */}
      <View style={styles.card}>
        <View style={styles.streakHeader}>
          <Text style={styles.cardTitle}>🔥 Sequência de Estudos</Text>
          <Text style={styles.streakNumber}>{todayStreak} dias</Text>
        </View>
        <Text style={styles.streakMessage}>
          Continue assim! Você está construindo um hábito incrível.
        </Text>
      </View>

      {/* Progresso Geral */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📊 Seu Progresso</Text>
        <ProgressBar progress={45} label="Cursos Iniciados" />
        <ProgressBar progress={25} label="Cursos Concluídos" />
        <Text style={styles.statsText}>12 horas de estudo total</Text>
      </View>

      {/* Áreas de Interesse */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎯 Suas Áreas de Interesse</Text>
        <View style={styles.interestsContainer}>
          {user?.interests?.map((interest, index) => (
            <View key={index} style={styles.interestBadge}>
              <Text style={styles.interestText}>{interest}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Ações Rápidas */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Courses')}
        >
          <Text style={styles.actionIcon}>📚</Text>
          <Text style={styles.actionTitle}>Explorar Cursos</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionCard}
          onPress={() => navigation.navigate('Assessment')}
        >
          <Text style={styles.actionIcon}>✅</Text>
          <Text style={styles.actionTitle}>Fazer Avaliação</Text>
        </TouchableOpacity>
      </View>

      {/* ODS Information */}
      <View style={styles.odsCard}>
        <Text style={styles.odsTitle}>🌍 Alinhado aos ODS da ONU</Text>
        <Text style={styles.odsText}>
          Este app contribui para: Educação de Qualidade (ODS 4), Trabalho Decente (ODS 8),
          Inovação (ODS 9) e Redução de Desigualdades (ODS 10).
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: colors.primary,
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    margin: 16,
    marginBottom: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  streakHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  streakNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.accent,
  },
  streakMessage: {
    fontSize: 14,
    color: colors.textLight,
  },
  statsText: {
    fontSize: 14,
    color: colors.textLight,
    marginTop: 8,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  interestBadge: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  interestText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  actionsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    textAlign: 'center',
  },
  odsCard: {
    backgroundColor: colors.secondary,
    borderRadius: 12,
    padding: 16,
    margin: 16,
    marginBottom: 32,
  },
  odsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  odsText: {
    fontSize: 12,
    color: '#FFFFFF',
    lineHeight: 18,
  },
});