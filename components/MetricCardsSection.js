// components/MetricCardsSection.js
import React, { useRef, useEffect, useState } from "react";
import { View, ScrollView, Dimensions } from "react-native";
import MetricCard from "./MetricCard";
import styles from "../screens/MachineDashboardStyles";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const screenWidth = Dimensions.get("window").width;
const CARD_WIDTH = screenWidth * 0.92;

export default function MetricCardsSection({
  operating,
  stop,
  disconnect,
  alarm,
}) {
  const scrollRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const cards = [
    {
      icon: <MaterialCommunityIcons name="check" size={22} color="#4CAF50" />,
      value: operating,
      label: "Operating Time",
      trend: "+2.3%",
      trendColor: "#4CAF50",
      bgColor: "#E8F5E9",
    },
    {
      icon: (
        <MaterialCommunityIcons
          name="pause-circle-outline"
          size={22}
          color="#FFC107"
        />
      ),
      value: stop,
      label: "Stop Time",
      trend: "-1.5%",
      trendColor: "#FFC107",
      bgColor: "#FFF9E6",
    },
    {
      icon: <MaterialCommunityIcons name="wifi-off" size={22} color="#FF5722" />,
      value: disconnect,
      label: "Disconnect Time",
      trend: "+0.8%",
      trendColor: "#FF5722",
      bgColor: "#FDECEA",
    },
    {
      icon: <Ionicons name="warning" size={22} color="#FF9800" />,
      value: alarm,
      label: "Alarm Time",
      trend: "+0.2%",
      trendColor: "#FF9800",
      bgColor: "#FFF4E6",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = currentIndex + 1;
      if (nextIndex >= cards.length) nextIndex = 0;

      scrollRef.current?.scrollTo({
        x: nextIndex * CARD_WIDTH,
        animated: true,
      });

      setCurrentIndex(nextIndex);
    }, 2000); // auto scroll every 1.5 sec

    return () => clearInterval(interval);
  }, [currentIndex]);

  return (
    <View style={{marginTop: 20}}>
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        snapToAlignment="center"
        decelerationRate="fast"
        scrollEventThrottle={16}
        onMomentumScrollEnd={(e) => {
          const index = Math.round(e.nativeEvent.contentOffset.x / CARD_WIDTH);
          setCurrentIndex(index);
        }}
      >
        {cards.map((item, idx) => (
          <View key={idx} style={{ width: CARD_WIDTH }}>
            <MetricCard {...item} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
