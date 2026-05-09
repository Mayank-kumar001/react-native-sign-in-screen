import { Ionicons } from '@expo/vector-icons';
import { useState } from "react";
import { Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Index() {
  const [showPassword, setShowPasword] = useState(false);
  const [focused, setFocused] = useState<"email" | "password" | null>(null);


  return (
    <SafeAreaView style={styles.safeArea}>

      <View style={styles.container}>
        {/* Header section */}
        <View style={styles.header}>
          <Image source={require("../../assets/logo.png")} style={styles.logo}></Image>
          <Text style={styles.signInTitle}>Sign In</Text>
          <Text style={styles.headerSubtitle}>Let's experiance the joy of telecare AI</Text>
        </View>
        {/* Form section */}
        <View style={styles.formContainer}>
          {/* Email */}
          <View>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={[
              styles.inputContainer,
              focused === "email" ? styles.inputContainerFocused : styles.inputContainerUnfocused,
            ]}>
              <Ionicons name="mail" size={24} color={"#000"} />
              <TextInput style={styles.textInput} placeholder="Enter your email"
                onFocus={() => setFocused("email")}
                onBlur={() => setFocused(null)}

              />
            </View>
          </View>
          {/* Password */}
          <View>
            <Text style={styles.inputLabel}>Password</Text>
            <View style={[
              styles.inputContainer,
              focused === "password" ? styles.inputContainerFocused : styles.inputContainerUnfocused,
            ]}>
              <Ionicons name="lock-closed" size={24} color={"#000"} />
              <TextInput secureTextEntry={!showPassword} style={styles.textInput} placeholder="Enter your password"
              onFocus={() => setFocused("password")}
                onBlur={() => setFocused(null)}

              />
              <Pressable onPress={() => setShowPasword((prev) => !prev)}>
                {showPassword ? <Ionicons name="eye" size={24} color={"#000"} /> : <Ionicons name="eye-off" size={24} color={"#bebebe"} />}
              </Pressable>
            </View>

          </View>
          <Pressable>
            <View style={styles.signInButton}>
              <Text style={styles.signInButtonText}>Sign In</Text>
              <Ionicons name="arrow-forward" size={24} color={"#fff"} />
            </View>
          </Pressable>

          <View style={styles.socialIconsContainer}>
            <View style={styles.logoContainer}>
              <Ionicons name="logo-google" size={24} color={"#000"} />
            </View>
            <View style={styles.logoContainer}>
              <Ionicons name="logo-facebook" size={24} color={"#000"} />
            </View>
            <View style={styles.logoContainer}>
              <Ionicons name="logo-github" size={24} color={"#000"} />
            </View>
          </View>

          <View>
            <View>
              <Text style={styles.bottomText}>Don't have an account? <Text style={styles.signUpText}>Sign Up</Text></Text>
            </View>
            <View style={styles.forgotPasswordContainer}>
              <Text style={styles.forgotPasswordText}>Forgot your Password ?</Text>
            </View>
          </View>
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 100,
    height: 100,
    marginBottom: 24,
  },
  signInTitle: {
    fontSize: 38,
    fontWeight: "bold",
    color: "#252525",
    marginBottom: 10,
  },
  headerSubtitle: {
    fontWeight: "200",
    fontSize: 14,
    color: "#989494",
  },
  formContainer: {
    flex: 1,
    gap: 20,
    paddingHorizontal: 40,
    marginTop: 80,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#252525",
    marginBottom: 8,
  },
  inputContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 2,
    borderRadius: 12,
    padding: 5,
    paddingHorizontal: 10,
    backgroundColor: "#fff",
    shadowColor: "#85cc17",
    shadowOffset: {
      width: 0,
      height: 0,
    },
    shadowRadius: 8,
  },
  inputContainerFocused: {
    borderColor: "#85cc17",
    shadowOpacity: 0.25,
    elevation: 12,
  },
  inputContainerUnfocused: {
    borderColor: "#d1d0d0",
    shadowOpacity: 0,
    elevation: 0,
  },
  textInput: {
    fontWeight: "500",
    flex: 1,
  },
  signInButton: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#85cc17",
    padding: 16,
    borderRadius: 16,
  },
  signInButtonText: {
    color: "#fff",
  },
  socialIconsContainer: {
    flexDirection: "row",
    gap: 16,
    justifyContent: "center",
    marginTop: 20,
  },
  logoContainer: {
    borderColor: "#9f9f9f",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    padding: 8,
    borderRadius: 12,
  },
  bottomTextContainer: {
    flexDirection: "row",
  },
  signUpText: {
    color: "#85cc17",
  },
  bottomText: {
    color: "#000",
    textAlign: "center",
  },
  forgotPasswordContainer: {
    alignItems: "center",
    marginTop: 10,
  },
  forgotPasswordText: {
    color: "#85cc17",
    textDecorationLine: "underline",
  },
});
