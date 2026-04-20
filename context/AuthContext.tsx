import { supabase } from "@/lib/supabase/client";
import { AuthContextType, signupProps, User } from "@/types/types";
import { createContext, ReactNode, useContext, useState } from "react";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // fetch users profile

  // const fetchUserProfile = async (userId: string): Promise<User | null> => {
  //   try {

  //     await supabase.from

  //     return{

  //     }
  //   } catch (err) {
  //     console.error("Error fetching profiles: ", err);
  //     return null;
  //   }
  // };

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

  //   signIn
  async function signIn(formData: signupProps): Promise<void> {
    try {
      setIsLoading(true);
      const { data: response, error } = await supabase.auth.signInWithPassword({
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
        // console.log("Signed In");
      }
    } catch (err) {
      console.error("SignIn failed: ", err);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }

  //   update user
  const updateUser = async (userData: Partial<User>) => {
    if (!user) return;

    try {
      const updateData: any = {};
      if (userData.name !== undefined) updateData.name = userData.name;
      if (userData.username !== undefined)
        updateData.username = userData.username;
      if (userData.profileImage !== undefined)
        updateData.profile_image_uri = userData.profileImage;
      if (userData.onBoardingComplete !== undefined)
        updateData.onboarding_complete = userData.onBoardingComplete;

      const { error, data } = await supabase
        .from("profiles")
        .update(updateData)
        .eq("id", user.id)
        .select()
        .maybeSingle();
      if (error) throw error;

      //   if (data) {
      //     const profile = await fetchUserProfile(data?.id);
      //     setUser(profile);
      //   }
    } catch (err) {
      throw err;
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, signUp, signIn, updateUser, isLoading }}
    >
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
