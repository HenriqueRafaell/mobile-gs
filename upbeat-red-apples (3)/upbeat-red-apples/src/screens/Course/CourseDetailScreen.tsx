import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Course } from '../../models/Course';
import { colors } from '../../styles/colors';
import { CustomButton } from '../../components/CustomButton';
import { ProgressBar } from '../../components/ProgressBar';

export const CourseDetailScreen = ({ route, navigation }: any) => {
  const { course }: { course: Course } = route.params;
  const [enrolled, setEnrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleEnroll = () => {
    setEnrolled(true);
    Alert.alert('Sucesso!', `Você foi inscrito no curso "${course.title}"`, [
      { text: 'OK' },
    ]);
  };

  const handleStartCourse = () => {
    Alert.alert(
      'Iniciar Curso',
      'Em um app real, aqui começaria o conteúdo do curso.',
      [{ text: 'OK' }]
    );
    setProgress(15);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Hero Section */}
      <View style={styles.hero}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={styles.heroContent}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{course.category}</Text>
          </View>
          <Text style={styles.title}>{course.title}</Text>
          <View style={styles.metaContainer}>
            <Text style={styles.metaText}>⏱️ {course.duration} min</Text>
            <Text style={styles.metaText}>📊 {course.level}</Text>
          </View>
        </View>
      </View>

      {/* Description */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📖 Sobre o Curso</Text>
        <Text style={styles.description}>{course.description}</Text>
      </View>

      {/* Progress if enrolled */}
      {enrolled && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Seu Progresso</Text>
          <ProgressBar progress={progress} />
        </View>
      )}

      {/* What You'll Learn */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🎯 O que você vai aprender</Text>
        <View style={styles.learningItem}>
          <Text style={styles.checkIcon}>✓</Text>
          <Text style={styles.learningText}>
            Fundamentos essenciais da área
          </Text>
        </View>
        <View style={styles.learningItem}>
          <Text style={styles.checkIcon}>✓</Text>
          <Text style={styles.learningText}>
            Aplicações práticas no mercado de trabalho
          </Text>
        </View>
        <View style={styles.learningItem}>
          <Text style={styles.checkIcon}>✓</Text>
          <Text style={styles.learningText}>
            Cases reais e exercícios hands-on
          </Text>
        </View>
        <View style={styles.learningItem}>
          <Text style={styles.checkIcon}>✓</Text>
          <Text style={styles.learningText}>
            Certificado de conclusão
          </Text>
        </View>
      </View>

      {/* Course Modules */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📚 Módulos do Curso</Text>
        {[1, 2, 3, 4].map((module) => (
          <View key={module} style={styles.moduleItem}>
            <View style={styles.moduleNumber}>
              <Text style={styles.moduleNumberText}>{module}</Text>
            </View>
            <View style={styles.moduleContent}>
              <Text style={styles.moduleTitle}>Módulo {module}</Text>
              <Text style={styles.moduleDesc}>
                {module === 1 && 'Introdução e Conceitos Básicos'}
                {module === 2 && 'Aprofundamento Teórico'}
                {module === 3 && 'Prática e Aplicações'}
                {module === 4 && 'Projeto Final e Certificação'}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Action Button */}
      <View style={styles.actionContainer}>
        {!enrolled ? (
          <CustomButton title="Inscrever-se no Curso" onPress={handleEnroll} />
        ) : (
          <CustomButton
            title={progress > 0 ? 'Continuar Curso' : 'Iniciar Curso'}
            onPress={handleStartCourse}
          />
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  hero: {
    backgroundColor: colors.primary,
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  backButton: {
    marginBottom: 20,
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 28,
  },
  heroContent: {},
  categoryBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  categoryText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 12,
  },
  metaContainer: {
    flexDirection: 'row',
    gap: 16,
  },
  metaText: {
    color: '#FFFFFF',
    fontSize: 14,
    opacity: 0.9,
  },
  section: {
    padding: 20,
    backgroundColor: colors.card,
    marginTop: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: colors.text,
    lineHeight: 22,
  },
  learningItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  checkIcon: {
    color: colors.success,
    fontSize: 18,
    marginRight: 12,
    fontWeight: 'bold',
  },
  learningText: {
    flex: 1,
    fontSize: 14,
    color: colors.text,
  },
  moduleItem: {
    flexDirection: 'row',
    marginBottom: 16,
    padding: 12,
    backgroundColor: colors.background,
    borderRadius: 8,
  },
  moduleNumber: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  moduleNumberText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  moduleContent: {
    flex: 1,
    justifyContent: 'center',
  },
  moduleTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 2,
  },
  moduleDesc: {
    fontSize: 12,
    color: colors.textLight,
  },
  actionContainer: {
    padding: 20,
    backgroundColor: colors.card,
    marginTop: 1,
    marginBottom: 20,
  },
});