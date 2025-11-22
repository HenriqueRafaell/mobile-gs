import { User } from '../models/User';
import { StorageService } from './StorageService';

export class AuthService {
  // Login
  static async login(email: string, password: string): Promise<User | null> {
    try {
      console.log('--- Tentativa de Login ---');
      console.log('Email digitado:', email);
      
      const users = await StorageService.getAllUsers();
      console.log('Usuários encontrados no banco:', JSON.stringify(users, null, 2));

      const user = users.find(
        (u) => u.email.trim().toLowerCase() === email.trim().toLowerCase() && u.password === password
      );

      if (user) {
        console.log('Usuário encontrado!', user.name);
        await StorageService.saveCurrentUser(user);
        return user;
      } else {
        console.log('Usuário NÃO encontrado ou senha incorreta.');
      }

      return null;
    } catch (error) {
      console.error('Erro ao fazer login:', error);
      return null;
    }
  }

  // Registro
  static async register(
    name: string,
    email: string,
    password: string,
    interests: string[]
  ): Promise<User | null> {
    try {
      const users = await StorageService.getAllUsers();
      
      // Verificar se email já existe
      const emailExists = users.some((u) => u.email.trim().toLowerCase() === email.trim().toLowerCase());
      if (emailExists) {
        throw new Error('Email já cadastrado');
      }

      const newUser: User = {
        id: Date.now().toString(),
        name,
        email: email.trim().toLowerCase(), // Normalizar email
        password,
        registrationDate: new Date(),
        interests,
      };

      console.log('Registrando novo usuário:', newUser);

      await StorageService.registerUser(newUser);
      await StorageService.saveCurrentUser(newUser);

      // Criar progresso inicial
      const initialProgress = {
        userId: newUser.id,
        coursesStarted: [],
        coursesCompleted: [],
        totalHoursStudied: 0,
        currentStreak: 0,
        achievements: [],
        timeline: [],
      };
      await StorageService.saveProgress(initialProgress);

      return newUser;
    } catch (error) {
      console.error('Erro ao registrar:', error);
      throw error;
    }
  }

  // Logout
  static async logout(): Promise<void> {
    try {
      await StorageService.clearCurrentUser();
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
      throw error;
    }
  }

  // Verificar se está logado
  static async isAuthenticated(): Promise<boolean> {
    const user = await StorageService.getCurrentUser();
    return user !== null;
  }
}