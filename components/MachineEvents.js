import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import styles from "../screens/MachineDashboardStyles";

export default function MachineEvents() {
  const events = [
    {
      machine: "MACHINE_2",
      start: "08:44:11",
      end: "08:47:54",
      duration: "223 sec",
      status: "STOP",
      color: "#F1948A",
    },
    {
      machine: "MACHINE_2",
      start: "08:47:54",
      end: "09:02:50",
      duration: "896 sec",
      status: "DISCONNECTED",
      color: "#F5B7B1",
    },
    {
      machine: "MACHINE_2",
      start: "09:03:00",
      end: "09:08:14",
      duration: "314 sec",
      status: "DISCONNECTED",
      color: "#F5B7B1",
    },
    {
      machine: "MACHINE_2",
      start: "09:08:15",
      end: "09:14:27",
      duration: "372 sec",
      status: "DISCONNECTED",
      color: "#F5B7B1",
    },
    {
      machine: "MACHINE_2",
      start: "09:14:27",
      end: "09:17:52",
      duration: "205 sec",
      status: "STOP",
      color: "#F1948A",
    },
  ];

  return (
    <View style={styles.eventsCard}>
      {/* HEADER */}
      <View style={styles.eventsHeader}>
        <View style={styles.headerLeft}>
          <LinearGradient
            colors={["#00ADEF", "#27AE60"]}
            style={styles.leftGradientBar}
          />
          <Text style={styles.eventsTitle}>Machine Events</Text>
        </View>

        <View style={{ flexDirection: "row" }}>
          <TouchableOpacity style={styles.roundIcon}>
            <Ionicons name="person-outline" size={18} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={[styles.roundIcon, { marginLeft: 8 }]}>
            <Ionicons
              name="filter-outline"
              size={18}
              color="#666"
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* SCROLLABLE TABLE */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator
        contentContainerStyle={{ paddingBottom: 10 }}
      >
        <View>
          {/* TABLE HEADER */}
          <View style={styles.eventTableHeader}>
            <Text style={styles.eventHeaderText}>MACHINE</Text>
            <Text style={styles.eventHeaderText}>START TIME</Text>
            <Text style={styles.eventHeaderText}>END TIME</Text>
            <Text style={styles.eventHeaderText}>DURATION</Text>
            {/* keep header width for STATUS column too */}
            <Text style={styles.eventHeaderText}>STATUS</Text>
          </View>

          {/* TABLE ROWS */}
          {events.map((e, i) => (
            <View key={i} style={styles.eventRow}>
              <Text style={styles.eventCell}>{e.machine}</Text>
              <Text style={styles.eventCell}>{e.start}</Text>
              <Text style={styles.eventCell}>{e.end}</Text>
              <Text style={styles.eventCell}>{e.duration}</Text>

              {/* STATUS column wrapper — important for centering */}
              <View style={styles.eventCellWrapper}>
                <View style={[styles.statusPill, { backgroundColor: e.color }]}>
                  <Text style={styles.statusPillText}>{e.status}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}
