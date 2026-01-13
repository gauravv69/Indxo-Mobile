// components/DashboardIcon.js
import React from "react";
import { TouchableOpacity, View } from "react-native";
import styles from "../screens/MachineDashboardStyles";

export default function DashboardIcon({ icon }) {
  return (
    <TouchableOpacity activeOpacity={0.7}>
      <View style={styles.dashboardIconWrapper}>{icon}</View>
    </TouchableOpacity>
  );
}
