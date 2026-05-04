import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  StatusBar,
  SafeAreaView,
  Platform,
  StyleSheet,
} from "react-native";
import { router } from "expo-router";
import api from "../utils/api";
import { saveAuthData, saveToken } from "../utils/storage";

const COUNTRY_OPTIONS = [
  { code: "US", dial: "+1" },
  { code: "IN", dial: "+91" },
  { code: "GB", dial: "+44" },
];

export default function LoginScreen() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(COUNTRY_OPTIONS[0]);
  const [showCountryPicker, setShowCountryPicker] = useState(false);

  const handleLogin = async () => {
    if (!phoneNumber) {
      Alert.alert("Error", "Enter phone number");
      return;
    }
    try {
      setLoading(true);
      const res = await api.post("/api/auth/login", {
        phoneNumber: selectedCountry.dial + phoneNumber,
      });
      const data = res.data;
      if (data.success) {
        await saveAuthData(data);
        await saveToken(data.token);
        Alert.alert("Success", data.message);
        router.replace("/components/MainApp");
      } else {
        Alert.alert("Error", data.message);
      }
    } catch (err) {
      console.log(err);
      Alert.alert("Error", "Invalid credentials or server error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-spark-bg">
      <StatusBar barStyle="light-content" backgroundColor="#0d0d12" />

      {/* ── Header ── */}
      <View className="flex-row items-center justify-between px-5 pt-3 pb-2 border-b border-[#1e1e28]">
        <TouchableOpacity
          className="w-10 h-10 justify-center"
          onPress={() => router.back()}
        >
          <Text className="text-[#aaaaaa] text-2xl">←</Text>
        </TouchableOpacity>

        <Text className="text-spark-salmon text-xl font-extrabold tracking-wide">
          Spark
        </Text>

        <View className="w-10" />
      </View>

      {/* ── Body ── */}
      <View className="flex-1 px-6 pt-8 items-center">

        {/* Logo */}
        <View
          className="w-[90px] h-[90px] rounded-full bg-[#1a1a24] border border-[#2a2a38] justify-center items-center mb-6"
          style={styles.logoShadow}
        >
          <Text className="text-spark-salmon text-2xl font-black">✦S</Text>
          <Text className="text-spark-salmon text-[7px] font-bold tracking-[2.5px] mt-1">
            LUMINOUS
          </Text>
        </View>

        {/* Title */}
        <Text className="text-white text-[32px] font-extrabold text-center mb-2 tracking-tight">
          Welcome Back
        </Text>
        <Text className="text-spark-muted text-sm text-center leading-6 mb-7">
          Sign in to continue your journey through{"\n"}the Spark network.
        </Text>

        {/* ── Card ── */}
        <View className="w-full bg-spark-card rounded-[22px] p-5 border border-spark-border">

          {/* Field label */}
          <Text className="text-[#ccccdd] text-xs font-bold tracking-wider mb-2.5">
            Phone Number
          </Text>

          {/* Phone Row */}
          <View className="flex-row gap-2.5 mb-3.5">
            {/* Country picker */}
            <TouchableOpacity
              className="flex-row items-center bg-spark-input rounded-2xl px-3.5 py-3.5 border border-spark-border gap-1.5"
              activeOpacity={0.75}
              onPress={() => setShowCountryPicker((v) => !v)}
            >
              <Text className="text-white text-sm font-semibold">
                {selectedCountry.code}
              </Text>
              <Text className="text-spark-muted text-[10px]">▾</Text>
            </TouchableOpacity>

            {/* Phone input */}
            <TextInput
              className="flex-1 bg-spark-input rounded-2xl px-4 py-3.5 text-white text-sm border border-spark-border"
              placeholder={`${selectedCountry.dial} (555) 000-0000`}
              placeholderTextColor="#44445a"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              keyboardType="phone-pad"
              selectionColor="#ff6b6b"
            />
          </View>

          {/* Country Dropdown */}
          {showCountryPicker && (
            <View className="bg-[#1c1c28] rounded-xl mb-3 border border-spark-border overflow-hidden">
              {COUNTRY_OPTIONS.map((c, idx) => (
                <TouchableOpacity
                  key={c.code}
                  className={`py-3 px-4 ${
                    idx < COUNTRY_OPTIONS.length - 1
                      ? "border-b border-[#2a2a38]"
                      : ""
                  }`}
                  onPress={() => {
                    setSelectedCountry(c);
                    setShowCountryPicker(false);
                  }}
                >
                  <Text className="text-[#dddddd] text-sm">
                    {c.code}  {c.dial}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}

          {/* Send Code Button */}
          <TouchableOpacity
            className={`rounded-full py-4 items-center mb-4 ${
              loading ? "bg-[#444444]" : "bg-spark-accent"
            }`}
            style={!loading ? styles.btnShadow : undefined}
            activeOpacity={0.85}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text className="text-white text-base font-bold tracking-wide">
              {loading ? "Sending…" : "Send Code"}
            </Text>
          </TouchableOpacity>

          {/* OR Divider */}
          <View className="flex-row items-center mb-4">
            <View className="flex-1 h-px bg-[#2a2a38]" />
            <Text className="text-spark-muted text-[11px] font-bold tracking-[2px] mx-3">
              OR
            </Text>
            <View className="flex-1 h-px bg-[#2a2a38]" />
          </View>

          {/* Social Buttons */}
          <View className="flex-row gap-3">
            <TouchableOpacity
              className="flex-1 bg-spark-input rounded-2xl py-3.5 items-center border border-spark-border"
              activeOpacity={0.75}
            >
              <Text className="text-white text-xs font-black tracking-[1.8px]">
                GOOGLE
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="flex-1 bg-spark-input rounded-2xl py-3.5 items-center border border-spark-border"
              activeOpacity={0.75}
            >
              <Text className="text-white text-xs font-black tracking-[2px]">
                iOS
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Legal Footer */}
        <Text className="text-spark-muted text-xs text-center mt-5 leading-5">
          By tapping 'Send Code', you agree to our{"\n"}
          <Text className="text-spark-salmon font-semibold">
            Terms of Service
          </Text>
          <Text className="text-spark-muted"> and </Text>
          <Text className="text-spark-salmon font-semibold">Privacy Policy</Text>
          <Text className="text-spark-muted">.</Text>
        </Text>

        {/* Register Link */}
        <TouchableOpacity
          className="mt-4 py-2"
          onPress={() => router.push("/components/Register")}
        >
          <Text className="text-spark-muted text-sm text-center">
            Don't have an account?{" "}
            <Text className="text-spark-salmon font-bold">Register</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

/* Only for shadow effects — not achievable via NativeWind alone */
const styles = StyleSheet.create({
  logoShadow: {
    shadowColor: "#ff6b6b",
    shadowOpacity: 0.2,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  btnShadow: {
    shadowColor: "#ff6b6b",
    shadowOpacity: 0.5,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 12,
  },
});