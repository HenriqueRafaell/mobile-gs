import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { StorageService } from '../../services/StorageService';
import { UserProgress, TimelineEvent } from '../../models/Progress';
import { colors } from '../../styles/colors';
import { ProgressBar } from '../../components/ProgressBar';

export const ProgressScreen = () => {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    const user = await StorageService.getCurrentUser();
    if (user) {
      let userProgress = await StorageService.getProgress(user.id);
      
      // Mock data se não houver progresso
      if (!userProgress) {
        userProgress = {
          userId: user.id,
          coursesStarted: ['1', '2'],
          coursesCompleted: ['3'],
          totalHoursStudied: 12,
          currentStreak: 7,
          achievements: [
            {
              id: '1',
              title: 'Primeiro Passo',
              description: 'Completou o primeiro curso',
              icon: '🎯',
              unlockedAt: new Date(),
            },
          ],
          timeline: [
            {
              id: '1',
              type: 'course_started',
              date: new Date(2024, 10, 15),
              description: 'Iniciou Introdução à IA',
              courseId: '1',
            },
            {
              id: '2',
              type: 'course_completed',
              date: new Date(2024, 10, 20),
              description: 'Concluiu Comunicação e Liderança',
              courseId: '3',
            },
            {
              id: '3',
              type: 'course_started',
              date: new Date(2024, 10, 22),
              description: 'Iniciou Sustentabilidade Corporativa',
              courseId: '2',
            },
            {
              id: '4',
              type: 'achievement_unlocked',
              date: new Date(2024, 10, 20),
              description: 'Desbloqueou conquista: Primeiro Passo',
            },
          ],
        };
      }
      
      setProgress(userProgress);
    }
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case 'course_started':
        return '📘';
      case 'course_completed':
        return '✅';
      case 'achievement_unlocked':
        return '🏆';
      default:
        return '📌';
    }
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
    });
  };

  if (!progress) {
    return (
      <View style={styles.container}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Meu Progresso</Text>
        <Text style={styles.subtitle}>Acompanhe sua evolução</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{progress.coursesStarted.length}</Text>
          <Text style={styles.statLabel}>Cursos Iniciados</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{progress.coursesCompleted.length}</Text>
          <Text style={styles.statLabel}>Concluídos</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{progress.totalHoursStudied}h</Text>
          <Text style={styles.statLabel}>Horas de Estudo</Text>
        </View>
      </View>

      {/* Overall Progress */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📊 Progresso Geral</Text>
        <ProgressBar
          progress={(progress.coursesCompleted.length / progress.coursesStarted.length) * 100}
          label="Taxa de Conclusão"
        />
      </View>

      {/* Achievements */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🏆 Conquistas</Text>
        {progress.achievements.map((achievement) => (
          <View key={achievement.id} style={styles.achievementItem}>
            <Text style={styles.achievementIcon}>{achievement.icon}</Text>
            <View style={styles.achievementContent}>
              <Text style={styles.achievementTitle}>{achievement.title}</Text>
              <Text style={styles.achievementDesc}>{achievement.description}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Timeline */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📅 Linha do Tempo</Text>
        <View style={styles.timeline}>
          {progress.timeline
            .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .map((event, index) => (
              <View key={event.id} style={styles.timelineItem}>
                <View style={styles.timelineMarker}>
                  <View style={styles.timelineDot} />
                  {index < progress.timeline.length - 1 && <View style={styles.timelineLine} />}
                </View>
                <View style={styles.timelineContent}>
                  <View style={styles.timelineHeader}>
                    <Text style={styles.timelineIcon}>{getTimelineIcon(event.type)}</Text>
                    <Text style={styles.timelineDate}>{formatDate(event.date)}</Text>
                  </View>
                  <Text style={styles.timelineDesc}>{event.description}</Text>
                </View>
              </View>
            ))}
        </View>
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
  title: {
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
  statsContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textLight,
    textAlign: 'center',
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    margin: 16,
    marginTop: 0,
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
  achievementItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    padding: 12,
    backgroundColor: colors.background,
    borderRadius: 8,
  },
  achievementIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  achievementContent: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  achievementDesc: {
    fontSize: 12,
    color: colors.textLight,
  },
  timeline: {
    paddingLeft: 8,
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  timelineMarker: {
    alignItems: 'center',
    marginRight: 12,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
    marginTop: 4,
  },
  timelineLine: {
    width: 2,
    flex: 1,
    backgroundColor: colors.border,
    marginTop: 4,
  },
  timelineContent: {
    flex: 1,
    paddingBottom: 8,
  },
  timelineHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  timelineIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  timelineDate: {
    fontSize: 12,
    color: colors.textLight,
    fontWeight: '600',
  },
  timelineDesc: {
    fontSize: 14,
    color: colors.text,
  },
});