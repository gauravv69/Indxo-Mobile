// components/MachineUtilization.js
import React from "react";
import { View, Text, Dimensions, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { PieChart } from "react-native-chart-kit";
import styles from "../screens/MachineDashboardStyles";

const screenWidth = Dimensions.get("window").width;

export default function MachineUtilization({ utilizationChartData, operating }) {
  return (
    <View style={styles.utilizationCard}>
      
      {/* HEADER */}
      <View style={styles.timelineHeaderContainer}>
        <View style={styles.timelineTitleWrapper}>
          <LinearGradient
            colors={["#00ADEF", "#27AE60"]}
            style={styles.timelineGradientBar}
          />

          <Text style={styles.utilizationTitle}>Machine Utilization</Text>
        </View>

        <TouchableOpacity style={styles.headerCircle}>
          <Ionicons name="sync" size={18} color="#666" />
        </TouchableOpacity>
      </View>

      {/* DONUT CHART WRAPPER */}
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <View
          style={{
            width: screenWidth - 45,
            height: 240,
            position: "relative",
          }}
        >
          <PieChart
            data={utilizationChartData.map((item) => ({
              ...item,
              legendFontSize: 0,
            }))}
            width={screenWidth - 40}
            height={220}
            accessor="population"
            backgroundColor="transparent"
            hasLegend={false}
            chartConfig={{
              color: () => `rgba(0, 0, 0, 0)`,
            }}
            paddingLeft={`${(screenWidth - 40) / 2 - 100}`}
            center={[10, 10]}
            absolute
            innerRadius={80}
            outerRadius={110}
          />

          {/* WHITE CENTER CIRCLE */}
          <View
            style={{
              position: "absolute",
              width: 140,
              height: 140,
              borderRadius: 150,
              backgroundColor: "#fff",
              top: "50%",
              left: "50%",
              transform: [{ translateX: -70 }, { translateY: -70 }],
            }}
          />

          {/* UPTIME TEXT */}
          <View
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: [{ translateX: -37 }, { translateY: -22 }],
              alignItems: "center",
            }}
          >
            <Text style={{ fontSize: 26, fontWeight: "700", color: "#333" }}>
              {operating.toFixed(1)}%
            </Text>
            <Text style={{ fontSize: 12, color: "#777" }}>UPTIME</Text>
          </View>
        </View>
      </View>

      {/* LEGEND */}
      <View style={styles.legendWrapper}>
        {utilizationChartData.map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View
              style={[styles.legendDot, { backgroundColor: item.color }]}
            />
            <Text style={styles.legendText}>
              {item.name} ({item.population}%)
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}
