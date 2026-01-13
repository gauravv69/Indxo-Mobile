// components/OperationTimeline.js
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Animated,
  TouchableOpacity,
} from "react-native";

import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import styles from "../screens/MachineDashboardStyles";

export default function OperationTimeline({
  operating,
  timeRange,
  selectedRange,
  sliderValue,
  setSliderValue,
  timelineData,
  changeTimeRange,
  timelineChartData,
  animatedTimeline,
  resetTimeline,
}) {
  return (
    <View style={styles.timelineCard}>
      {/* HEADER */}
      <View style={styles.timelineHeaderContainer}>
        <View style={styles.timelineTitleWrapper}>
          <LinearGradient
            colors={["#00ADEF", "#27AE60"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={styles.timelineGradientBar}
          />

          <Text style={styles.timelineTitle}>Machine Operation Timeline</Text>
        </View>

        {/* HEADER ICONS */}
        <View style={styles.timelineHeaderIcons}>
          <TouchableOpacity
            style={styles.headerCircle}
            onPress={() => resetTimeline && resetTimeline()}
          >
            <Ionicons name="sync" size={18} color="#666" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.headerCircle}>
            <MaterialIcons name="history" size={18} color="#666" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerCircle}>
            <Ionicons name="settings-outline" size={18} color="#666" />
          </TouchableOpacity>
        </View>
      </View>

      {/* SUMMARY */}
      <View style={styles.summaryRow}>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryValue}>{operating}%</Text>
          <Text style={styles.summaryLabel}>Total Uptime</Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryValue}>85.6%</Text>
          <Text style={styles.summaryLabel}>Efficiency</Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryValue}>24 hrs</Text>
          <Text style={styles.summaryLabel}>Total Time</Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* MACHINE LABEL */}
      <Text style={styles.machineLabel}>MACHINE_2 Status Timeline</Text>

      <Text style={styles.sliderLabel}>
        {selectedRange.start} - {selectedRange.end}
      </Text>

      <View style={styles.timeFilters}>
        <TouchableOpacity
          onPress={() =>
            changeTimeRange(
              { start: "08:40", end: "10:58" },
              timelineChartData.morning
            )
          }
        >
          <Text style={styles.timeFilterBtn}>Morning</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            changeTimeRange(
              { start: "10:58", end: "14:00" },
              timelineChartData.afternoon
            )
          }
        >
          <Text style={styles.timeFilterBtn}>Afternoon</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() =>
            changeTimeRange(
              { start: "13:01", end: "14:00" },
              timelineChartData.lastHour
            )
          }
        >
          <Text style={styles.timeFilterBtn}>Last Hour</Text>
        </TouchableOpacity>
      </View>

      {/* TIMELINE BAR */}
      <View style={styles.timelineBar}>
        {timelineData.map((val, i) => {
          const bgColor = val < 2 ? "#E74C3C" : val < 4 ? "#F5B041" : "#27AE60";

          const widthInterp = animatedTimeline.interpolate({
            inputRange: [0, 1],
            outputRange: ["0%", `${val * 10}%`],
          });

          return (
            <Animated.View
              key={i}
              style={[
                styles.segment,
                { width: widthInterp, backgroundColor: bgColor },
              ]}
            />
          );
        })}
      </View>

      {/* LEGEND */}
      <View style={styles.legendWrapper}>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#27AE60" }]} />
          <Text style={styles.legendText}>Operating</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#F5B041" }]} />
          <Text style={styles.legendText}>Stopped</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#E74C3C" }]} />
          <Text style={styles.legendText}>Disconnected</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendDot, { backgroundColor: "#FF9800" }]} />
          <Text style={styles.legendText}>Alarm</Text>
        </View>
      </View>

      {/* TIME LABELS */}
      <View style={styles.timelineTimes}>
        <Text style={styles.timeLabel}>08:40</Text>
        <Text style={styles.timeLabel}>10:00</Text>
        <Text style={styles.timeLabel}>11:20</Text>
        <Text style={styles.timeLabel}>12:40</Text>
        <Text style={styles.timeLabel}>14:00</Text>
      </View>
    </View>
  );
}
