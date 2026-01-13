// ------------------------------
// Imports
// ------------------------------
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  Animated,
  TouchableOpacity,
} from "react-native";

import Slider from "@react-native-community/slider";
import { LinearGradient } from "expo-linear-gradient";
import * as Animatable from "react-native-animatable";

import { Dimensions } from "react-native";

import Header from "../components/Header";
import DashboardHeaderCard from "../components/DashboardHeaderCard";
import MetricCardsSection from "../components/MetricCardsSection";
import OperationTimeline from "../components/OperationTimeline";
import MachineUtilization from "../components/MachineUtilization";
import PerformanceTrend from "../components/PerformanceTrend";
import StopReasons from "../components/StopReasons";
import MachineStatus from "../components/MachineStatus";
import RecentAlerts from "../components/RecentAlerts";
import MachineEvents from "../components/MachineEvents";
import Footer from "../components/Footer";
import SlideMenu from "../components/SlideMenu";
import { useNavigation } from "@react-navigation/native";

import styles from "./MachineDashboardStyles";

import {
  Ionicons,
  MaterialCommunityIcons,
  FontAwesome5,
  MaterialIcons,
} from "@expo/vector-icons";

// Screen width reference
const screenWidth = Dimensions.get("window").width;

// Theme constant
const INDIGO_BLUE = "#00ADEF";

// ---------------------------------------------------
//     MAIN DASHBOARD SCREEN
// ---------------------------------------------------
export default function MachineDashboard() {
  // ----------------------------------------------
  // METRIC STATES (shown in metric cards)
  // ----------------------------------------------
  const [operating, setOperating] = useState(0);
  const [stop, setStop] = useState(0);
  const [disconnect, setDisconnect] = useState(0);
  const [alarm, setAlarm] = useState(0);

  // ------------------------------
  // SLIDE MENU STATE & ANIMATION
  // ------------------------------
  const MENU_WIDTH = 260;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuTranslateX = useState(new Animated.Value(-MENU_WIDTH))[0];

  const toggleMenu = () => {
    if (isMenuOpen) {
      Animated.timing(menuTranslateX, {
        toValue: -MENU_WIDTH,
        duration: 260,
        useNativeDriver: true,
      }).start(() => setIsMenuOpen(false));
    } else {
      setIsMenuOpen(true);
      Animated.timing(menuTranslateX, {
        toValue: 0,
        duration: 260,
        useNativeDriver: true,
      }).start();
    }
  };

  const navigation = useNavigation();

  // ----------------------------------------------
  // TIMELINE STATES & ANIMATION CONTROLLER
  // ----------------------------------------------
  const [timeRange, setTimeRange] = useState("08:40 - 14:00");
  const [timelineData, setTimelineData] = useState([1, 2, 5, 1, 4, 1]);
  const animatedTimeline = useState(new Animated.Value(0))[0];

  // Time labels for the timeline
  const timeMarks = ["08:40", "10:00", "11:20", "12:40", "14:00"];

  // ----------------------------------------------
  // PERFORMANCE TREND LIVE-DATA (Line Chart)
  // ----------------------------------------------
  const [liveData, setLiveData] = useState([90, 50, 85, 75, 40, 35, 65]);

  // ----------------------------------------------
  // SELECTED TIME RANGE (based on slider)
  // ----------------------------------------------
  const [selectedRange, setSelectedRange] = useState({
    start: "08:40",
    end: "14:00",
  });

  // ----------------------------------------------
  // METRIC CARD ANIMATION ON SCREEN LOAD
  // ----------------------------------------------
  useEffect(() => {
    animateValue(setOperating, 78.5);
    animateValue(setStop, 12.2);
    animateValue(setDisconnect, 8.3);
    animateValue(setAlarm, 1);
  }, []);

  // ----------------------------------------------
  // LIVE DATA AUTO-UPDATE (Performance Trend)
  // ----------------------------------------------
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveData((prevData) =>
        prevData.map((val) => {
          const change = Math.random() * 10 - 5;
          const updated = Math.min(Math.max(val + change, 20), 100); // clamp 20–100
          return updated;
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  // ----------------------------------------------
  // SMOOTH NUMBER ANIMATION FOR METRIC CARDS
  // ----------------------------------------------
  const animateValue = (setValue, target) => {
    let start = 0;

    const interval = setInterval(() => {
      start += 2;

      if (start >= target) {
        clearInterval(interval);
        setValue(target);
      } else {
        setValue(parseFloat(start.toFixed(1)));
      }
    }, 40);
  };

  // ----------------------------------------------
  // PREDEFINED TIMELINE DATA GROUPS (Filters)
  // ----------------------------------------------
  const timelineChartData = {
    morning: [2, 1, 4, 3, 2, 1],
    afternoon: [1, 1, 5, 3, 4, 2],
    lastHour: [3, 5, 2],
  };

  // Reset timeline to default range & data
  const resetTimeline = () => {
    // Reset the selected range
    setSelectedRange({ start: "08:40", end: "14:00" });

    // Reset timeline data to default
    setTimelineData([1, 2, 5, 1, 4, 1]);

    // Re-run the animation
    animatedTimeline.setValue(0);
    Animated.timing(animatedTimeline, {
      toValue: 1,
      duration: 600,
      useNativeDriver: false,
    }).start();
  };

  // ----------------------------------------------
  // TIMELINE FILTER BUTTON HANDLER
  // ----------------------------------------------
  const changeTimeRange = (range, newData) => {
    setSelectedRange(range);
    setTimelineData(newData);

    animatedTimeline.setValue(0);
    Animated.timing(animatedTimeline, {
      toValue: 1,
      duration: 600,
      useNativeDriver: false,
    }).start();
  };

  // Animate timeline on page load
  useEffect(() => {
    animatedTimeline.setValue(0);
    Animated.timing(animatedTimeline, {
      toValue: 1,
      duration: 600,
      useNativeDriver: false,
    }).start();
  }, []);

  // ----------------------------------------------
  // UTILIZATION PIE CHART DATA
  // ----------------------------------------------
  const utilizationChartData = [
    { name: "Operating", population: operating, color: "#27AE60" },
    { name: "Stop", population: stop, color: "#F5B041" },
    { name: "Disconnected", population: disconnect, color: "#E74C3C" },
    { name: "Alarm", population: alarm, color: "#FF9800" },
  ];

  // ----------------------------------------------
  // RENDER UI
  // ----------------------------------------------
  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={{ paddingBottom: 120 }} // space so footer does not overlap
        showsVerticalScrollIndicator={false}
      >
        {/* 🔝 Top Header (Logo + Icons) */}
        <Header />

        {/* 📌 Title Card */}
        <DashboardHeaderCard />

        {/* 📊 Metric Cards */}
        <MetricCardsSection
          operating={operating}
          stop={stop}
          disconnect={disconnect}
          alarm={alarm}
        />

        {/* ⏱️ Operation Timeline */}
        <OperationTimeline
          operating={operating}
          selectedRange={selectedRange}
          timelineData={timelineData}
          changeTimeRange={changeTimeRange}
          timelineChartData={timelineChartData}
          animatedTimeline={animatedTimeline}
          resetTimeline={resetTimeline}
        />

        {/* 🔄 Utilization Pie Chart */}
        <MachineUtilization
          utilizationChartData={utilizationChartData}
          operating={operating}
        />

        {/* 📈 Performance Trend */}
        <PerformanceTrend liveData={liveData} />

        {/* 🔧 Stop Reasons */}
        <StopReasons />

        {/* 🏭 Machine Status */}
        <MachineStatus />

        {/* 🔔 Recent Alerts */}
        <RecentAlerts />

        {/* 📜 Machine Events */}
        <MachineEvents />
      </ScrollView>

      {/* Slide Menu */}
      <SlideMenu
        isMenuOpen={isMenuOpen}
        toggleMenu={toggleMenu}
        menuTranslateX={menuTranslateX}
        MENU_WIDTH={MENU_WIDTH}
        styles={styles}
        activeRoute="MachineDashboard" // ✅ tells menu which page is active
        navigation={navigation} // ✅ allows navigation
      />

      {/* 📌 STICKY FOOTER (always at bottom) */}
      <Footer />
    </View>
  );
}
