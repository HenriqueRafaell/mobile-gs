export const validation = {
  email: (email: string): boolean => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  },
  
  password: (password: string): boolean => {
    return password.length >= 6;
  },
  
  name: (name: string): boolean => {
    return name.trim().length >= 3;
  },
};