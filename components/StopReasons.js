import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { BarChart } from "react-native-gifted-charts";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import MaskedView from "@react-native-masked-view/masked-view";
import styles from "../screens/MachineDashboardStyles";

import { Dimensions } from "react-native";
const screenWidth = Dimensions.get("window").width;


export default function StopReasons() {
  const [activeIndex, setActiveIndex] = useState(null);

  const chartData = [
    { label: "Maintenance", value: 48, color: "#FF6B81", fade: "#FF6B8144" },
    {
      label: "Material Shortage",
      value: 32,
      color: "#5DADE2",
      fade: "#5DADE244",
    },
    { label: "Tool Change", value: 22, color: "#F7DC6F", fade: "#F7DC6F44" },
    { label: "Setup", value: 15, color: "#48C9B0", fade: "#48C9B044" },
    { label: "Breakdown", value: 10, color: "#BB8FCE", fade: "#BB8FCE44" },
  ];

  return (
    <View style={styles.stopCard}>
      {/* HEADER */}
      <View style={styles.stopHeader}>
        <View style={styles.headerLeft}>
          <LinearGradient
            colors={["#00ADEF", "#27AE60"]}
            style={styles.leftGradientBar}
          />
          <Text style={styles.stopTitle}>Stop Reasons</Text>
        </View>

        <TouchableOpacity
          style={styles.roundIcon}
          onPress={() => setActiveIndex(null)} // ← CLEAR TOOLTIP
        >
          <Ionicons name="sync" size={18} color="#666" />
        </TouchableOpacity>
      </View>

      {/* CHART BOX */}
      <View style={styles.stopChartBox}>
        {/* MOVE CHART UP / CENTER */}
        <View style={{ marginTop: -65, marginLeft: -50, }}>
          <BarChart
            data={chartData.map((i, index) => ({
              value: i.value,
              frontColor: i.color,
              gradientColor: i.fade,
              showGradient: true,
              onPress: () => setActiveIndex(index),
            }))}
            horizontal
            barWidth={25}
            barBorderRadius={6}
            noOfSections={5}
            maxValue={48}
            /* REMOVE Y-AXIS LABELS */
            hideYAxisText={true}
            yAxisLabelWidth={0}
            yAxisThickness={0}
            leftShiftForYAxisLabels={0}
            spacing={10}
            initialSpacing={20}
            hideRules={true}
            xAxisThickness={0}
            showFractionalValues={false}
            /* ADD LABEL INSIDE BAR */
            renderCustomBarContent={(item, index) => (
              <Text
                style={{
                  position: "absolute",
                  left: 10,
                  color: "#fff",
                  fontWeight: "600",
                }}
              >
                {chartData[index].label}
              </Text>
            )}
            disableScroll
          />
        </View>

        {/* TOOLTIP */}
        {activeIndex !== null && (
          <View
            style={[
              styles.stopTooltip,
              {
                top: 20 + activeIndex * 30, // dynamically position tooltip by row
              },
            ]}
          >
            <Text style={styles.stopTooltipTitle}>
              {chartData[activeIndex].label}
            </Text>
            <Text style={styles.stopTooltipValue}>
              Hours: {chartData[activeIndex].value}
            </Text>
          </View>
        )}
      </View>
    </View>
  );
}
