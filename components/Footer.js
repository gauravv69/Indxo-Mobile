import React from "react";
import { View, Text } from "react-native";
import styles from "../screens/MachineDashboardStyles";

export default function Footer() {
  return (
    <View style={styles.footerContainer}>
      <Text style={styles.footerText}>© 2026 INDXO Machine Monitoring</Text>
    </View>
  );
}
