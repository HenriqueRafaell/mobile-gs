import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../models/User';
import { UserProgress } from '../models/Progress';


export class StorageService {
  private static USER_KEY = '@SkillUpPlus:user';
  private static USERS_KEY = '@SkillUpPlus:users';
  private static PROGRESS_KEY = '@SkillUpPlus:progress';

  // Salvar usuário atual
  static async saveCurrentUser(user: User): Promise<void> {
    try {
      await AsyncStorage.setItem(this.USER_KEY, JSON.stringify(user));
    } catch (error) {
      console.error('Erro ao salvar usuário:', error);
      throw error;
    }
  }

  // Obter usuário atual
  static async getCurrentUser(): Promise<User | null> {
    try {
      const userData = await AsyncStorage.getItem(this.USER_KEY);
      return userData ? JSON.parse(userData) : null;
    } catch (error) {
      console.error('Erro ao obter usuário:', error);
      return null;
    }
  }

  // Salvar novo usuário (registro)
  static async registerUser(user: User): Promise<void> {
    try {
      const usersData = await AsyncStorage.getItem(this.USERS_KEY);
      const users: User[] = usersData ? JSON.parse(usersData) : [];
      users.push(user);
      await AsyncStorage.setItem(this.USERS_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Erro ao registrar usuário:', error);
      throw error;
    }
  }

  // Buscar todos os usuários
  static async getAllUsers(): Promise<User[]> {
    try {
      const usersData = await AsyncStorage.getItem(this.USERS_KEY);
      return usersData ? JSON.parse(usersData) : [];
    } catch (error) {
      console.error('Erro ao buscar usuários:', error);
      return [];
    }
  }

  // Salvar progresso do usuário
  static async saveProgress(progress: UserProgress): Promise<void> {
    try {
      await AsyncStorage.setItem(
        `${this.PROGRESS_KEY}:${progress.userId}`,
        JSON.stringify(progress)
      );
    } catch (error) {
      console.error('Erro ao salvar progresso:', error);
      throw error;
    }
  }

  // Obter progresso do usuário
  static async getProgress(userId: string): Promise<UserProgress | null> {
    try {
      const progressData = await AsyncStorage.getItem(`${this.PROGRESS_KEY}:${userId}`);
      return progressData ? JSON.parse(progressData) : null;
    } catch (error) {
      console.error('Erro ao obter progresso:', error);
      return null;
    }
  }

  // Limpar dados (logout)
  static async clearCurrentUser(): Promise<void> {
    try {
      await AsyncStorage.removeItem(this.USER_KEY);
    } catch (error) {
      console.error('Erro ao limpar usuário:', error);
      throw error;
    }
  }
}