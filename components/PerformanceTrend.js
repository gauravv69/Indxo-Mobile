// components/PerformanceTrend.js
import React from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import styles from "../screens/MachineDashboardStyles";

const screenWidth = Dimensions.get("window").width;

export default function PerformanceTrend({ liveData }) {
  return (
    <View style={styles.performanceCard}>
      
      {/* HEADER */}
      <View style={styles.performanceHeader}>
        <LinearGradient
          colors={["#00ADEF", "#27AE60"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 1 }}
          style={styles.gradientLine}
        />

        <Text style={styles.performanceTitle}>Performance Trend</Text>

        <TouchableOpacity style={styles.roundIcon}>
          <Ionicons name="sync" size={18} color="#666" />
        </TouchableOpacity>
      </View>

      {/* CHART */}
      <View style={styles.chartContainer}>
        <LineChart
          data={{
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [
              {
                data: liveData,
                color: () => `rgba(39, 174, 96, 1)`,
                withDots: true,
              },
              {
                data: liveData.map((val) => val - 10),
                color: () => `rgba(39, 174, 96, 0.35)`,
                strokeWidth: 2,
                withDots: true,
              },
              {
                data: [0, 100],
                color: () => `rgba(0, 0, 0, 0)`,
                strokeWidth: 0,
                withDots: false,
              },
            ],
            legend: ["This Week", "Last Week"],
          }}
          width={screenWidth - 75}
          height={200}
          bezier
          fromZero
          segments={5}
          yAxisSuffix="%"
          yAxisInterval={1}
          withShadow={false}
          withVerticalLines={true}
          withHorizontalLines={true}
          chartConfig={{
            backgroundColor: "#fff",
            backgroundGradientFrom: "#fff",
            backgroundGradientTo: "#fff",
            decimalPlaces: 0,
            propsForDots: {
              r: "5",
              strokeWidth: "2",
              stroke: "#fff",
            },
            color: (opacity = 1) => `rgba(0,0,0,${opacity})`,
            labelColor: (opacity = 1) => `rgba(120,120,120,${opacity})`,
            propsForBackgroundLines: {
              strokeDasharray: "4",
              strokeWidth: 1,
              stroke: "#eee",
            },
          }}
          style={{ borderRadius: 10 }}
        />
      </View>
    </View>
  );
}
