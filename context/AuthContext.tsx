import { supabase } from "@/lib/supabase/client";
import { AuthContextType, signupProps, User } from "@/types/types";
import { createContext, ReactNode, useContext, useState } from "react";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // fetch users profile
//   const fetchUserProfile = async (userId: string): Promise<User | null> => {
//     try {

//         const {data,error}=await supabase.from("")

//     } catch (err) {
//       console.error("Error in fetching userprofile");
//       return null;
//     }
//   };

  //signUp
  async function signUp(formData: signupProps): Promise<void> {
    try {
      setIsLoading(true);
      const { data: response, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
      });

      if (error) throw error;

      if (response.user) {
        setUser({
          id: response.user.id,
          email: response.user.email || "",
          name: "",
          username: "",
        });
      }
    } catch (err) {
      console.error("SignUp failed: ", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthContext.Provider value={{ user, signUp, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (context === undefined) {
    throw new Error("Must be inside provider");
  }
  return context;
};
