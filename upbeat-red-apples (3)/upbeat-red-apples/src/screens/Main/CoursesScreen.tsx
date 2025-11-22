import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput } from 'react-native';
import { CourseCard } from '../../components/CourseCard';
import { Course } from '../../models/Course';
import { colors } from '../../styles/colors';

const MOCK_COURSES: Course[] = [
  {
    id: '1',
    title: 'Introdução à Inteligência Artificial',
    description: 'Aprenda os fundamentos de IA e Machine Learning aplicados ao mercado de trabalho.',
    category: 'IA',
    duration: 120,
    level: 'Iniciante',
    image: '',
    modules: [],
  },
  {
    id: '2',
    title: 'Sustentabilidade Corporativa',
    description: 'Entenda práticas ESG e como implementá-las em organizações.',
    category: 'Sustentabilidade',
    duration: 90,
    level: 'Intermediário',
    image: '',
    modules: [],
  },
  {
    id: '3',
    title: 'Comunicação e Liderança',
    description: 'Desenvolva soft skills essenciais para posições de liderança.',
    category: 'Soft Skills',
    duration: 60,
    level: 'Iniciante',
    image: '',
    modules: [],
  },
  {
    id: '4',
    title: 'Gestão Ágil de Projetos',
    description: 'Domine metodologias ágeis como Scrum e Kanban.',
    category: 'Gestão',
    duration: 150,
    level: 'Avançado',
    image: '',
    modules: [],
  },
];

export const CoursesScreen = ({ navigation }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCourses, setFilteredCourses] = useState(MOCK_COURSES);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = MOCK_COURSES.filter(
      (course) =>
        course.title.toLowerCase().includes(query.toLowerCase()) ||
        course.description.toLowerCase().includes(query.toLowerCase()) ||
        course.category.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredCourses(filtered);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Explorar Cursos</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar cursos..."
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>

      <ScrollView style={styles.content}>
        {filteredCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onPress={() => navigation.navigate('CourseDetail', { course })}
          />
        ))}
      </ScrollView>
    </View>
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
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  content: {
    flex: 1,
    paddingTop: 8,
  },
});