// components/Header.js
import React, { useState } from "react";
import { View, Image, TouchableOpacity, Text } from "react-native";
import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
} from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import HeaderIcon from "./HeaderIcon";
import styles from "../screens/MachineDashboardStyles";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";

export default function Header() {
  const [showProfile, setShowProfile] = useState(false);
  const navigation = useNavigation();

  return (
    <View style={styles.topHeader}>
      <Image source={require("../assets/indxo.webp")} style={styles.logo} />

      <View style={styles.headerIcons}>
        <HeaderIcon icon={<Ionicons name="search-outline" size={18} />} />
        <HeaderIcon
          icon={<MaterialCommunityIcons name="chart-bar" size={18} />}
        />
        <HeaderIcon
          icon={<Ionicons name="chatbubble-ellipses-outline" size={18} />}
        />
        <HeaderIcon icon={<FontAwesome5 name="file-alt" size={16} />} />

        {/* ✅ PROFILE IMAGE */}
        <TouchableOpacity onPress={() => setShowProfile(!showProfile)}>
          <Image
            source={require("../assets/profile.png")} // ✅ your X image
            style={styles.profileImage}
          />
        </TouchableOpacity>
      </View>

      {/* ✅ PROFILE POPUP */}
      {showProfile && (
        <BlurView intensity={35} tint="dark" style={styles.profileBlurWrap}>
          <LinearGradient
            colors={["#5A7CFF", "#8AA7FF"]}
            style={styles.profilePopup}
          >
            {/* ✅ TOP LOGO */}
            <View style={styles.profileTopLogoWrap}>
              <Image
                source={require("../assets/profile.png")}
                style={styles.profileTopLogo}
              />
            </View>

            <Text style={styles.profileName}>Janson Albi</Text>
            <Text style={styles.profileEmail}>janson.albi@indxo.com</Text>
            <Text style={styles.profileRole}>Production Manager</Text>

            <TouchableOpacity style={styles.profileItem}>
              <Ionicons name="settings-outline" size={16} color="#fff" />
              <Text style={styles.profileItemText}>Settings</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.profileItem}>
              <Ionicons name="person-outline" size={16} color="#fff" />
              <Text style={styles.profileItemText}>View Profile</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.profileItem}
              onPress={() => {
                setShowProfile(false);
                navigation.replace("Login");
              }}
            >
              <Ionicons name="log-out-outline" size={16} color="#fff" />
              <Text style={styles.profileItemText}>Logout</Text>
            </TouchableOpacity>

            {/* ✅ CLOSE */}
            <TouchableOpacity
              style={styles.profileClose}
              onPress={() => setShowProfile(false)}
            >
              <Ionicons name="close" size={18} color="#fff" />
              <Text style={styles.profileItemText}>Close</Text>
            </TouchableOpacity>
          </LinearGradient>
        </BlurView>
      )}
    </View>
  );
}
