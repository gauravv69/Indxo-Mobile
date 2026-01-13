// components/MetricCard.js
import React from "react";
import { View, Text } from "react-native";
import * as Animatable from "react-native-animatable";
import styles from "../screens/MachineDashboardStyles";

export default function MetricCard({
  icon,
  value,
  label,
  trend,
  trendColor,
  bgColor,
}) {
  return (
    <Animatable.View
      animation="fadeInUp"
      duration={600}
      style={styles.metricCard}
    >
      {/* LEFT + RIGHT SIDE WRAPPER */}
      <View style={styles.metricRow}>

        {/* LEFT SIDE: ICON + VALUE */}
        <View style={styles.metricLeft}>
          {icon}
          <Animatable.Text
            animation="flipInY"
            duration={800}
            style={styles.metricValue}
          >
            {value}%
          </Animatable.Text>
        </View>

        {/* RIGHT SIDE: LABEL + TREND */}
        <View style={styles.metricRight}>
          <Text style={styles.metricLabel}>{label}</Text>

          <View style={styles.metricTrendWrapper}>
            <View style={[styles.trendBox, { backgroundColor: bgColor }]}>
              <Text style={[styles.trendValue, { color: trendColor }]}>
                {trend}
              </Text>
            </View>

            <Text style={styles.trendLabel}>from last week</Text>
          </View>
        </View>
      </View>
    </Animatable.View>
  );
}
