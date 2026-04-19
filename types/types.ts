export interface signupProps {
  email: string;
  password: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  username: string;
  profileImage?: string;
  onBoardingComplete?: boolean;
}

export interface AuthContextType {
  user: User | null;
  signUp: (data: signupProps) => Promise<void>;
  signIn: (data: signupProps) => Promise<void>;
  updateUser: (userData: Partial<User>) => Promise<void>;
  isLoading: boolean;
}
