import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { colors } from '../../styles/colors';
import { CustomButton } from '../../components/CustomButton';

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

const SAMPLE_QUESTIONS: Question[] = [
  {
    id: 1,
    text: 'Qual é o principal objetivo da requalificação profissional?',
    options: [
      'Apenas conseguir um novo emprego',
      'Adaptar-se às mudanças do mercado de trabalho',
      'Trabalhar menos horas',
      'Ganhar mais dinheiro rapidamente',
    ],
    correctAnswer: 1,
  },
  {
    id: 2,
    text: 'O que significa a sigla IA?',
    options: [
      'Internet Avançada',
      'Informática Aplicada',
      'Inteligência Artificial',
      'Inovação Automatizada',
    ],
    correctAnswer: 2,
  },
  {
    id: 3,
    text: 'Qual ODS da ONU trata de "Educação de Qualidade"?',
    options: ['ODS 3', 'ODS 4', 'ODS 8', 'ODS 10'],
    correctAnswer: 1,
  },
];

export const AssessmentScreen = ({ navigation }: any) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (selectedAnswers[currentQuestion] === undefined) {
      Alert.alert('Atenção', 'Selecione uma resposta antes de continuar');
      return;
    }

    if (currentQuestion < SAMPLE_QUESTIONS.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const calculateResults = () => {
    let correct = 0;
    SAMPLE_QUESTIONS.forEach((question, index) => {
      if (selectedAnswers[index] === question.correctAnswer) {
        correct++;
      }
    });

    const percentage = (correct / SAMPLE_QUESTIONS.length) * 100;
    setShowResults(true);

    Alert.alert(
      'Avaliação Concluída!',
      `Você acertou ${correct} de ${SAMPLE_QUESTIONS.length} questões (${percentage.toFixed(0)}%)`,
      [{ text: 'Ver Resultados' }]
    );
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
  };

  if (showResults) {
    const correct = SAMPLE_QUESTIONS.filter(
      (q, i) => selectedAnswers[i] === q.correctAnswer
    ).length;
    const percentage = (correct / SAMPLE_QUESTIONS.length) * 100;

    return (
      <ScrollView style={styles.container}>
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>🎉 Avaliação Concluída!</Text>
          <View style={styles.scoreCard}>
            <Text style={styles.scoreNumber}>{percentage.toFixed(0)}%</Text>
            <Text style={styles.scoreLabel}>
              {correct} de {SAMPLE_QUESTIONS.length} corretas
            </Text>
          </View>

          <View style={styles.recommendationsCard}>
            <Text style={styles.recommendationsTitle}>
              📌 Recomendações para você:
            </Text>
            {percentage >= 70 ? (
              <>
                <Text style={styles.recommendationText}>
                  ✓ Continue explorando cursos avançados em IA
                </Text>
                <Text style={styles.recommendationText}>
                  ✓ Aprofunde-se em Sustentabilidade Corporativa
                </Text>
              </>
            ) : (
              <>
                <Text style={styles.recommendationText}>
                  ✓ Comece pelos cursos de nível Iniciante
                </Text>
                <Text style={styles.recommendationText}>
                  ✓ Revise os conceitos fundamentais
                </Text>
              </>
            )}
          </View>

          <CustomButton
            title="Fazer Novamente"
            onPress={handleRestart}
            variant="outline"
          />
          <CustomButton
            title="Explorar Cursos"
            onPress={() => navigation.navigate('Courses')}
          />
        </View>
      </ScrollView>
    );
  }

  const question = SAMPLE_QUESTIONS[currentQuestion];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Avaliação de Competências</Text>
      </View>

      {/* Progress */}
      <View style={styles.progressContainer}>
        <Text style={styles.progressText}>
          Questão {currentQuestion + 1} de {SAMPLE_QUESTIONS.length}
        </Text>
        <View style={styles.progressBar}>
          <View
            style={[
              styles.progressFill,
              {
                width: `${
                  ((currentQuestion + 1) / SAMPLE_QUESTIONS.length) * 100
                }%`,
              },
            ]}
          />
        </View>
      </View>

      {/* Question */}
      <ScrollView style={styles.content}>
        <Text style={styles.questionText}>{question.text}</Text>

        {question.options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.optionCard,
              selectedAnswers[currentQuestion] === index &&
                styles.optionCardSelected,
            ]}
            onPress={() => handleSelectAnswer(index)}
          >
            <View
              style={[
                styles.optionRadio,
                selectedAnswers[currentQuestion] === index &&
                  styles.optionRadioSelected,
              ]}
            />
            <Text
              style={[
                styles.optionText,
                selectedAnswers[currentQuestion] === index &&
                  styles.optionTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Action */}
      <View style={styles.actionContainer}>
        <CustomButton
          title={
            currentQuestion === SAMPLE_QUESTIONS.length - 1
              ? 'Finalizar'
              : 'Próxima'
          }
          onPress={handleNext}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: 20,
  },
  backIcon: {
    color: '#FFFFFF',
    fontSize: 28,
    marginRight: 16,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
  },
  progressContainer: {
    padding: 20,
    backgroundColor: colors.card,
  },
  progressText: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 8,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.success,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 24,
    lineHeight: 28,
  },
  optionCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: colors.border,
  },
  optionCardSelected: {
    borderColor: colors.primary,
    backgroundColor: '#EEF5FF',
  },
  optionRadio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    marginRight: 12,
  },
  optionRadioSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primary,
  },
  optionText: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  optionTextSelected: {
    color: colors.primary,
    fontWeight: '600',
  },
  actionContainer: {
    padding: 20,
    backgroundColor: colors.card,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  resultsContainer: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  resultsTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 24,
  },
  scoreCard: {
    backgroundColor: colors.success,
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
  },
  scoreNumber: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  scoreLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 8,
  },
  recommendationsCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 24,
  },
  recommendationsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.text,
    marginBottom: 12,
  },
  recommendationText: {
    fontSize: 14,
    color: colors.text,
    marginBottom: 8,
    lineHeight: 20,
  },
});