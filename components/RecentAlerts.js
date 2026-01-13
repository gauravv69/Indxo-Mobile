import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import styles from "../screens/MachineDashboardStyles";

export default function RecentAlerts() {
  const alerts = [
    {
      type: "stopped",
      icon: "alert-circle-outline",
      color: "#F1C40F",
      title: "MACHINE_1 Stopped",
      desc: "MACHINE_1 has stopped operation",
      time: "12:47 PM",
    },
    {
      type: "operational",
      icon: "checkmark-circle-outline",
      color: "#2ECC71",
      title: "MACHINE_2 Operational",
      desc: "MACHINE_2 is now operational",
      time: "12:46 PM",
    },
    {
      type: "alarm",
      icon: "warning-outline",
      color: "#E74C3C",
      title: "MACHINE_2 Alarm",
      desc: "Machine reported an alarm state",
      time: "11:29 AM",
    },
    {
      type: "stopped",
      icon: "alert-circle-outline",
      color: "#F1C40F",
      title: "MACHINE_2 Stopped",
      desc: "Machine stopped operation",
      time: "11:15 AM",
    },
    {
      type: "disconnected",
      icon: "remove-circle-outline",
      color: "#E74C3C",
      title: "MACHINE_1 Disconnected",
      desc: "Machine disconnected from network",
      time: "09:30 AM",
    },
  ];

  return (
    <View style={styles.alertCard}>
      {/* HEADER */}
      <View style={styles.alertHeader}>
        <View style={styles.headerLeft}>
          <LinearGradient
            colors={["#00ADEF", "#27AE60"]}
            style={styles.leftGradientBar}
          />
          <Text style={styles.alertTitle}>Recent Alerts</Text>
        </View>

        <TouchableOpacity style={styles.roundIcon}>
          <Ionicons name="time-outline" size={18} color="#666" />
        </TouchableOpacity>
      </View>

      {/* ALERT LIST */}
      {alerts.map((alert, i) => (
        <View key={i}>
          <View style={styles.alertRow}>
            {/* ICON */}
            <View
              style={[
                styles.alertIconCircle,
                { backgroundColor: `${alert.color}22`, borderColor: alert.color }
              ]}
            >
              <Ionicons name={alert.icon} size={20} color={alert.color} />
            </View>

            {/* TEXT */}
            <View style={{ flex: 1 }}>
              <Text style={styles.alertTitleText}>{alert.title}</Text>
              <Text style={styles.alertDesc}>{alert.desc}</Text>
              <Text style={styles.alertTime}>{alert.time}</Text>
            </View>
          </View>

          {/* Divider except after last item */}
          {i !== alerts.length - 1 && <View style={styles.alertDivider} />}
        </View>
      ))}
    </View>
  );
}
