import React from "react";
import { View, Text } from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import DashboardIcon from "./DashboardIcon";
import styles from "../screens/MachineDashboardStyles";

export default function DashboardHeaderCard() {
  return (
    <View style={styles.headerCard}>
      <Text style={styles.title}>Machine Monitoring Dashboard</Text>
      <Text style={styles.subtitle}>Real-time machine status and performance</Text>

      <View style={styles.dashboardIcons}>
        <DashboardIcon
          icon={<MaterialCommunityIcons name="download" size={20} />}
        />
        <DashboardIcon
          icon={<MaterialCommunityIcons name="printer" size={20} />}
        />
        <DashboardIcon
          icon={<MaterialCommunityIcons name="chart-line" size={20} />}
        />
      </View>
    </View>
  );
}
