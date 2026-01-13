// components/HeaderIcon.js
import React from "react";
import { TouchableOpacity, Animated } from "react-native";
import styles from "../screens/MachineDashboardStyles";

const WHITE = "#ffffffff";

export default function HeaderIcon({ icon }) {
  const scale = new Animated.Value(1);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPressIn={() =>
        Animated.spring(scale, { toValue: 1.1, useNativeDriver: true }).start()
      }
      onPressOut={() =>
        Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()
      }
    >
      <Animated.View
        style={[styles.headerIconWrapper, { transform: [{ scale }] }]}
      >
        {React.cloneElement(icon, { color: WHITE })}
      </Animated.View>
    </TouchableOpacity>
  );
}
