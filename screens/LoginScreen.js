import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  Alert,
  Switch,
} from "react-native";

import { LinearGradient } from "expo-linear-gradient";
import { Video } from "expo-av";
import { useNavigation } from "@react-navigation/native"; // ✅ ADD THIS
import styles from "./LoginStyles";

export default function LoginScreen() {
  const navigation = useNavigation(); // ✅ ADD THIS

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isCreateMode, setIsCreateMode] = useState(false);

  const handleLogin = () => {
    if (!username || !password) {
      Alert.alert("Error", "Please enter both username and password!");
      return;
    }
    navigation.navigate("MachineDashboard"); // ✅ NOW WORKS!
  };

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [usernameCA, setUsernameCA] = useState("");
  const [passwordCA, setPasswordCA] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Error states
  const [errors, setErrors] = useState({});

  const [createStep, setCreateStep] = useState(1);

  const validateStep2 = () => {
    const newErrors = {};

    if (!usernameCA || usernameCA.length < 3)
      newErrors.usernameCA = "Username must be at least 3 characters long";

    if (!passwordCA || passwordCA.length < 8)
      newErrors.passwordCA = "Password must be at least 8 characters long";

    if (confirmPassword !== passwordCA)
      newErrors.confirmPassword = "Passwords do not match";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  return (
    <View style={{ flex: 1 }}>
      {/* 🎥 Background Video */}
      <Video
        source={require("../assets/bg-login.mp4")}
        style={styles.videoBackground}
        resizeMode="cover"
        shouldPlay
        isLooping
        isMuted
      />

      <View style={styles.videoOverlay} />

      {/* MAIN CONTENT */}
      <View style={styles.container}>
        <View style={styles.brandContent}>
          <Image source={require("../assets/indxo.webp")} style={styles.logo} />

          <View style={styles.tagline}>
            <Text style={styles.taglineText}>
              AI-Powered Manufacturing Solutions{"\n"}
              Deliver Precision, Reduce Downtime, Boost Productivity,{"\n"}
              Transform Industrial Operations
            </Text>
          </View>
        </View>

        {/* CARD — CHANGES BASED ON MODE */}
        {/* LOGIN / CREATE ACCOUNT CARD */}
        <View style={styles.loginCard}>
          {/* ===================================================== */}
          {/* 🔵 SIGN IN FORM */}
          {/* ===================================================== */}
          {!isCreateMode && (
            <>
              <Text style={styles.loginTitle}>Sign In</Text>
              <Text style={styles.loginSubtitle}>
                Enter your credentials to access your account
              </Text>

              <Text style={styles.label}>Username</Text>
              <LinearGradient
                colors={["#000", "#000"]}
                style={styles.inputWrapper}
              >
                <TextInput
                  style={styles.input}
                  placeholder="Enter your username"
                  placeholderTextColor="#aaa"
                  value={username}
                  onChangeText={setUsername}
                />
              </LinearGradient>

              <Text style={styles.label}>Password</Text>
              <LinearGradient
                colors={["#000", "#000"]}
                style={styles.inputWrapper}
              >
                <TextInput
                  style={styles.input}
                  secureTextEntry
                  placeholder="Enter your password"
                  placeholderTextColor="#aaa"
                  value={password}
                  onChangeText={setPassword}
                />
              </LinearGradient>

              <View style={styles.formActions}>
                <View style={styles.rememberMe}>
                  <Switch
                    value={rememberMe}
                    onValueChange={setRememberMe}
                    thumbColor={rememberMe ? "#00ADEF" : "#fff"}
                  />
                  <Text style={styles.rememberText}>Remember me</Text>
                </View>

                <TouchableOpacity>
                  <Text style={styles.forgotPassword}>Forgot password?</Text>
                </TouchableOpacity>
              </View>

              <TouchableOpacity
                style={styles.loginButton}
                onPress={handleLogin}
              >
                <Text style={styles.loginButtonText}>Sign In</Text>
              </TouchableOpacity>

              <Text style={styles.footerText}>
                Don’t have an account?{" "}
                <Text
                  style={styles.linkText}
                  onPress={() => {
                    setIsCreateMode(true);
                    setCreateStep(2); // 👈 DIRECTLY GO TO STEP 2
                  }}
                >
                  Create Account
                </Text>
              </Text>
            </>
          )}

          {/* ===================================================== */}
          {/* 🔵 CREATE ACCOUNT FORM */}
          {/* ===================================================== */}
          {isCreateMode && (
            <>
              <Text style={styles.loginTitle}>Create Account</Text>
              <Text style={styles.loginSubtitle}>
                Join our platform and get started
              </Text>

              {/* --------------------------------------------------------- */}
              {/* STEP 1 — FULL NAME / EMAIL / PHONE */}
              {/* --------------------------------------------------------- */}

              {/* --------------------------------------------------------- */}
              {/* STEP 2 — USERNAME / PASSWORD / CONFIRM PASSWORD */}
              {/* --------------------------------------------------------- */}
              {createStep === 2 && (
                <>
                  {/* USERNAME */}
                  <Text style={styles.label}>Username</Text>
                  <LinearGradient
                    colors={["#000", "#000"]}
                    style={[
                      styles.inputWrapper,
                      errors.usernameCA && {
                        borderWidth: 1,
                        borderColor: "red",
                      },
                    ]}
                  >
                    <TextInput
                      style={styles.input}
                      placeholder="Choose a username"
                      placeholderTextColor="#aaa"
                      value={usernameCA}
                      onChangeText={(t) => {
                        setUsernameCA(t);
                        setErrors({ ...errors, usernameCA: null });
                      }}
                    />
                  </LinearGradient>
                  {errors.usernameCA && (
                    <Text style={{ color: "red", marginBottom: 10 }}>
                      {errors.usernameCA}
                    </Text>
                  )}

                  {/* PASSWORD */}
                  <Text style={styles.label}>Password</Text>
                  <LinearGradient
                    colors={["#000", "#000"]}
                    style={[
                      styles.inputWrapper,
                      errors.passwordCA && {
                        borderWidth: 1,
                        borderColor: "red",
                      },
                    ]}
                  >
                    <TextInput
                      style={styles.input}
                      placeholder="Create a password"
                      placeholderTextColor="#aaa"
                      secureTextEntry
                      value={passwordCA}
                      onChangeText={(t) => {
                        setPasswordCA(t);
                        setErrors({ ...errors, passwordCA: null });
                      }}
                    />
                  </LinearGradient>
                  {errors.passwordCA && (
                    <Text style={{ color: "red", marginBottom: 10 }}>
                      {errors.passwordCA}
                    </Text>
                  )}

                  {/* CONFIRM PASSWORD */}
                  <Text style={styles.label}>Confirm Password</Text>
                  <LinearGradient
                    colors={["#000", "#000"]}
                    style={[
                      styles.inputWrapper,
                      confirmPassword !== "" &&
                        (confirmPassword === passwordCA
                          ? { borderWidth: 1, borderColor: "lime" }
                          : { borderWidth: 1, borderColor: "red" }),
                    ]}
                  >
                    <TextInput
                      style={styles.input}
                      placeholder="Confirm your password"
                      placeholderTextColor="#aaa"
                      secureTextEntry
                      value={confirmPassword}
                      onChangeText={(t) => {
                        setConfirmPassword(t);
                        setErrors({ ...errors, confirmPassword: null });
                      }}
                    />
                  </LinearGradient>
                  {errors.confirmPassword && (
                    <Text style={{ color: "red", marginBottom: 10 }}>
                      {errors.confirmPassword}
                    </Text>
                  )}

                  {/* BUTTONS */}
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                      marginTop: 10,
                    }}
                  >
                    <TouchableOpacity
                      style={[
                        styles.loginButton,
                        { backgroundColor: "#333", width: "45%" },
                      ]}
                      onPress={() => setCreateStep(1)}
                    >
                      <Text style={styles.loginButtonText}>Previous</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={[styles.loginButton, { width: "45%" }]}
                      onPress={() => {
                        if (validateStep2()) {
                          Alert.alert(
                            "Success",
                            "Account created successfully!"
                          );
                          setIsCreateMode(false);
                          setCreateStep(1);
                        }
                      }}
                    >
                      <Text style={styles.loginButtonText}>Next</Text>
                    </TouchableOpacity>
                  </View>
                </>
              )}

              {/* FOOTER */}
              <Text
                style={styles.footerText}
                onPress={() => setIsCreateMode(false)}
              >
                Already have an account?{" "}
                <Text style={styles.linkText}>Sign In</Text>
              </Text>
            </>
          )}
        </View>
      </View>
    </View>
  );
}
