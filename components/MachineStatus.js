import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import styles from "../screens/MachineDashboardStyles";

export default function MachineStatus() {
  const machines = [
    {
      name: "MACHINE_2",
      status: "Operating",
      color: "#2ECC71",
      since: "11:15 AM",
    },
    {
      name: "MACHINE_1",
      status: "Disconnected",
      color: "#E74C3C",
      since: "09:30 AM",
    },
    {
      name: "MACHINE_3",
      status: "Stopped",
      color: "#F1C40F",
      since: "10:45 AM",
    },
  ];

  return (
    <View style={styles.machineStatusCard}>
      {/* HEADER */}
      <View style={styles.machineHeader}>
        <View style={styles.headerLeft}>
          <LinearGradient
            colors={["#00ADEF", "#27AE60"]}
            style={styles.leftGradientBar}
          />
          <Text style={styles.machineTitle}>Machine Status</Text>
        </View>

        <TouchableOpacity style={styles.roundIcon}>
          <Ionicons name="settings-outline" size={18} color="#666" />
        </TouchableOpacity>
      </View>

      {/* MACHINE LIST */}
      {machines.map((item, i) => (
<LinearGradient
  key={i}
  colors={["#ffffff", "#f8f8f8"]}
  style={styles.machineBox}
>
  <View style={styles.machineRow}>
    
    {/* LEFT SIDE (Name + Status) */}
    <View style={styles.leftBlock}>
      <Text style={styles.machineName}>{item.name}</Text>

      <View style={styles.statusRow}>
        <View
          style={[styles.statusDot, { backgroundColor: item.color }]}
        />
        <Text style={styles.machineStatus}>{item.status}</Text>
      </View>
    </View>

    {/* RIGHT SIDE (Since + Time) */}
    <View style={styles.rightBlock}>
      <Text style={styles.sinceLabel}>Since:</Text>
      <Text style={styles.sinceValue}>{item.since}</Text>
    </View>

  </View>
</LinearGradient>

      ))}
    </View>
  );
}
