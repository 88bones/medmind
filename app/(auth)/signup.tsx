import { COLORS } from "@/constant/colors";
import { useAuth } from "@/context/AuthContext";
import { signupProps } from "@/types/types";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SignUp() {
  const router = useRouter();

  const [data, setData] = useState<signupProps>({
    email: "",
    password: "",
  });

  const { signUp, isLoading } = useAuth();

  const handleChange = (field: keyof signupProps, value: string) => {
    setData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSignUp = async () => {
    if (!data.email || !data.password) {
      Alert.alert("Error", "Please fill in all fields.");
      return;
    }

    if (data.password.length < 6) {
      Alert.alert("Error", "Passwords must be atleast 6 characters.");
      return;
    }
    try {
      await signUp(data);
      router.push("/(auth)/onBoarding");
    } catch (err) {
      Alert.alert("Error", "Failed to signup");
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "android" ? "height" : "padding"}
      style={styles.keyboard}
    >
      <SafeAreaView edges={["top", "bottom"]} style={styles.container}>
        <View style={styles.content}>
          <Text style={styles.title}>Create Account.</Text>
          <Text style={styles.subtitle}>Sign up to track your medication.</Text>
          <View style={styles.form}>
            <Text style={styles.formlabel}>Email</Text>
            <TextInput
              placeholder="johndoe@example.com"
              placeholderTextColor={COLORS.dark}
              keyboardType="email-address"
              autoComplete="email"
              autoCapitalize="none"
              value={data.email}
              onChangeText={(text) => handleChange("email", text)}
              style={styles.input}
            />
            <Text style={styles.formlabel}>Password</Text>
            <TextInput
              placeholder="********"
              placeholderTextColor={COLORS.dark}
              autoComplete="password"
              secureTextEntry
              autoCapitalize="none"
              value={data.password}
              onChangeText={(text) => handleChange("password", text)}
              style={styles.input}
            />

            <TouchableOpacity style={styles.button} onPress={handleSignUp}>
              {isLoading ? (
                <ActivityIndicator size={24} color={COLORS.light} />
              ) : (
                <Text style={styles.buttonText}>Sign Up</Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => router.push("/(auth)/signin")}
            >
              <Text style={styles.linkButtonText}>
                Already have an account?{" "}
                <Text style={styles.linkText}>Sign In</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>{" "}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  keyboard: {
    flex: 1,
    width: "100%",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.light,
  },
  content: { padding: 24, width: "100%" },
  title: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 8,
    color: COLORS.blue,
  },
  subtitle: { fontSize: 16, marginBottom: 32, color: "gray" },
  form: {
    width: "100%",
  },
  input: {
    backgroundColor: "#F8F8F8",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#EBEBEB",
  },
  button: {
    width: "100%",
    backgroundColor: COLORS.blue,
    padding: 16,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: { fontSize: 16, color: COLORS.light, fontWeight: 600 },
  formlabel: {
    paddingBottom: 8,
    color: COLORS.darkblue,
    fontWeight: 600,
  },
  linkButton: { marginTop: 18, alignItems: "center" },
  linkButtonText: { color: "gray", fontSize: 14 },
  linkText: {
    color: COLORS.darkblue,
    fontWeight: 600,
    textDecorationLine: "underline",
  },
});
