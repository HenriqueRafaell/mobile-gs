export interface Course {
  id: string;
  title: string;
  description: string;
  category: 'IA' | 'Sustentabilidade' | 'Soft Skills' | 'Gestão';
  duration: number;
  level: 'Iniciante' | 'Intermediário' | 'Avançado';
  image: string;
  modules: Module[];
}

export interface Module {
  id: string;
  title: string;
  content: string;
  completed: boolean;
}