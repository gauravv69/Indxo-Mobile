// components/SlideMenu.js
import React, { useState } from "react";
import {
  View,
  Text,
  Animated,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialCommunityIcons, Feather } from "@expo/vector-icons";

export default function SlideMenu({
  isMenuOpen,
  toggleMenu,
  menuTranslateX,
  MENU_WIDTH,
  styles,
  activeRoute,
  navigation,
}) {
  const [openERP, setOpenERP] = useState(false);
  const [openPlaybook, setOpenPlaybook] = useState(false);
  const [openPDIM, setOpenPDIM] = useState(false);
  const [openShopfloor, setOpenShopfloor] = useState(false);
  const [openDigitalChecksheets, setOpenDigitalChecksheets] = useState(false);
  const [openAutoOffset, setOpenAutoOffset] = useState(false);
  const [openSupplyChain, setOpenSupplyChain] = useState(false);
  const [openSafetySecurity, setOpenSafetySecurity] = useState(false);
  const [openSafety, setOpenSafety] = useState(false);

  const MenuItem = ({
    icon,
    label,
    active,
    hasArrow,
    isOpen,
    onPress,
    route,
  }) => {
    const isHighlighted = active || isOpen; // ✅ ACTIVE OR OPEN = BLUE

    return (
      <>
        <TouchableOpacity
          onPress={() => {
            if (route) {
              toggleMenu();
              navigation.navigate(route);
            }
            if (onPress) onPress();
          }}
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            paddingVertical: 14,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              flex: 1,
            }}
          >
            {/* ✅ ICON WRAPPER */}
            <View
              style={{
                width: 32,
                height: 32,
                borderRadius: 10,
                backgroundColor: isHighlighted ? "#E6FAFA" : "#F3F3F3",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {React.cloneElement(icon, {
                color: isHighlighted ? "#00ADEF" : "#555", // ✅ ICON TURNS BLUE
              })}
            </View>

            {/* ✅ TEXT */}
            <Text
              numberOfLines={2}
              style={{
                fontSize: 14,
                fontWeight: isHighlighted ? "600" : "500",
                color: isHighlighted ? "#00ADEF" : "#222", // ✅ TEXT TURNS BLUE
                flexShrink: 1,
                maxWidth: 180,
                lineHeight: 18,
              }}
            >
              {label}
            </Text>
          </View>

          {/* ✅ ARROW */}
          {hasArrow && (
            <Ionicons
              name={isOpen ? "chevron-down" : "chevron-up"}
              size={18}
              color={isOpen ? "#00ADEF" : "#888"} // ✅ ARROW ALSO TURNS BLUE
            />
          )}
        </TouchableOpacity>

        <View style={{ height: 1, backgroundColor: "#EAEAEA" }} />
      </>
    );
  };

  const SubMenuItem = ({ label, active, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingVertical: 8,
        paddingLeft: 10,
        marginLeft: 14,
        borderRadius: 8,
        backgroundColor: active ? "#E6FAFA" : "transparent",
      }}
    >
      <Text
        style={{
          fontSize: 12,
          fontWeight: active ? "600" : "500",
          color: active ? "#00ADEF" : "#666",
        }}
      >
        {label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <>
      {/* ✅ FLOATING TOGGLE BUTTON (UNCHANGED) */}
      <Animated.View
        style={[
          styles.floatingMenuBtn,
          {
            transform: [
              {
                translateX: menuTranslateX.interpolate({
                  inputRange: [-MENU_WIDTH, 0],
                  outputRange: [0, MENU_WIDTH],
                }),
              },
            ],
          },
        ]}
      >
        <TouchableOpacity onPress={toggleMenu}>
          <Ionicons
            name={isMenuOpen ? "chevron-forward" : "chevron-back"}
            size={22}
            color="#000"
          />
        </TouchableOpacity>
      </Animated.View>

      {/* ✅ SLIDE MENU PANEL */}
      {isMenuOpen && (
        <Animated.View
          style={[
            styles.slideMenu,
            {
              transform: [{ translateX: menuTranslateX }],
            },
          ]}
        >
          <ScrollView showsVerticalScrollIndicator={false}>
            {/* ✅ SUPER ADMIN DASHBOARD (TOP ITEM) */}
            <MenuItem
              label="Super Admin Dashboard"
              icon={
                <Ionicons name="person-circle-outline" size={20} color="#555" />
              }
            />

            {/* ✅ MACHINE MONITORING DASHBOARD (ACTIVE) */}
            <MenuItem
              label="Machine Monitoring Dashboard"
              route="MachineDashboard" // ✅ navigation
              active={activeRoute === "MachineDashboard"}
              icon={
                <MaterialCommunityIcons
                  name="cog-outline"
                  size={18}
                  color={
                    activeRoute === "MachineDashboard" ? "#00ADEF" : "#555"
                  }
                />
              }
            />

            {/* ✅ ERP WITH TOGGLE */}
            <MenuItem
              label="ERP"
              hasArrow
              isOpen={openERP} // ✅ ADD THIS
              icon={
                <MaterialCommunityIcons
                  name="file-document-outline"
                  size={18}
                  color="#555"
                />
              }
              onPress={() => setOpenERP(!openERP)}
            />

            {/* ✅ ERP SUB ITEMS */}
            {openERP && (
              <View style={{ paddingLeft: 50 }}>
                <TouchableOpacity style={{ paddingVertical: 10 }}>
                  <Text style={{ color: "#555", fontSize: 13 }}>
                    Work Orders
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity style={{ paddingVertical: 10 }}>
                  <Text style={{ color: "#555", fontSize: 13 }}>
                    ERP Integration
                  </Text>
                </TouchableOpacity>

                <View
                  style={{
                    height: 1,
                    backgroundColor: "#EAEAEA",
                  }}
                />
              </View>
            )}

            <MenuItem
              label="Masters"
              icon={
                <MaterialCommunityIcons
                  name="database-outline"
                  size={18}
                  color="#555"
                />
              }
            />

            <MenuItem
              label="Indxo PlayBook"
              hasArrow
              isOpen={openPlaybook} // ✅ ADD THIS
              icon={<Feather name="book" size={18} color="#555" />}
              onPress={() => setOpenPlaybook(!openPlaybook)}
            />

            {openPlaybook && (
              <View style={{ paddingLeft: 50 }}>
                {/* ✅ Assembly Line Dashboard (BOLD, NO ARROW) */}
                <TouchableOpacity style={{ paddingVertical: 10 }}>
                  <Text
                    style={{ color: "#222", fontSize: 13, fontWeight: "600" }}
                  >
                    Assembly Line Dashboard
                  </Text>
                </TouchableOpacity>

                {/* ✅ PDIM (BOLD + ARROW) */}
                <TouchableOpacity
                  onPress={() => setOpenPDIM(!openPDIM)}
                  style={{
                    paddingVertical: 10,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{ color: "#222", fontSize: 13, fontWeight: "600" }}
                  >
                    PDIM
                  </Text>
                  <Ionicons
                    name={openPDIM ? "chevron-up" : "chevron-down"}
                    size={16}
                    color="#888"
                  />
                </TouchableOpacity>

                {openPDIM && (
                  <View style={{ paddingLeft: 14 }}>
                    {[
                      "Production Module",
                      "Maintenance Module",
                      "Maintenance Dashboard",
                      "OEE",
                      "Production Activity",
                      "Production Planning",
                      "Quality Dashboard",
                    ].map((item, index) => (
                      <SubMenuItem
                        key={index}
                        label={item}
                        active={activeRoute === item}
                        onPress={() => {
                          toggleMenu(); // ✅ close menu on click
                          navigation.navigate(item); // ✅ optional routing later
                        }}
                      />
                    ))}
                  </View>
                )}

                {/* ✅ Shopfloor (BOLD + ARROW) */}
                <TouchableOpacity
                  onPress={() => setOpenShopfloor(!openShopfloor)}
                  style={{
                    paddingVertical: 10,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{ color: "#222", fontSize: 13, fontWeight: "600" }}
                  >
                    Shopfloor
                  </Text>
                  <Ionicons
                    name={openShopfloor ? "chevron-up" : "chevron-down"}
                    size={16}
                    color="#888"
                  />
                </TouchableOpacity>

                {openShopfloor && (
                  <View style={{ paddingLeft: 14 }}>
                    {[
                      "Machine Monitor",
                      "Server Monitor",
                      "IT Monitoring",
                      "Energy Monitor",
                      "Holiday Management",
                    ].map((item, index) => (
                      <SubMenuItem
                        key={index}
                        label={item}
                        active={activeRoute === item}
                        onPress={() => {
                          toggleMenu(); // ✅ close menu on click
                          navigation.navigate(item); // ✅ optional routing later
                        }}
                      />
                    ))}
                  </View>
                )}

                {/* ✅ QDIM Dashboard (BOLD, NO ARROW) */}
                <TouchableOpacity style={{ paddingVertical: 10 }}>
                  <Text
                    style={{ color: "#222", fontSize: 13, fontWeight: "600" }}
                  >
                    QDIM Dashboard
                  </Text>
                </TouchableOpacity>

                {/* ✅ Tool Life Monitor (BOLD, NO ARROW) */}
                <TouchableOpacity style={{ paddingVertical: 10 }}>
                  <Text
                    style={{ color: "#222", fontSize: 13, fontWeight: "600" }}
                  >
                    Tool Life Monitor
                  </Text>
                </TouchableOpacity>

                {/* ✅ Divider */}
                <View style={{ height: 1, backgroundColor: "#EAEAEA" }} />
              </View>
            )}

            <MenuItem
              label="Digital Checksheets"
              hasArrow
              isOpen={openDigitalChecksheets}
              icon={
                <MaterialCommunityIcons
                  name="clipboard-text-outline"
                  size={18}
                  color="#555"
                />
              }
              onPress={() => setOpenDigitalChecksheets(!openDigitalChecksheets)}
            />

            {openDigitalChecksheets && (
              <View style={{ paddingLeft: 30 }}>
                {["Digital Check Sheets", "Document Upload", "QR Scanner"].map(
                  (item, index) => (
                    <SubMenuItem
                      key={index}
                      label={item}
                      active={activeRoute === item}
                      onPress={() => {
                        toggleMenu();
                        navigation.navigate(item);
                      }}
                    />
                  )
                )}

                {/* ✅ Divider after Digital Checksheets group */}
                <View
                  style={{
                    height: 1,
                    backgroundColor: "#EAEAEA",
                    marginTop: 6,
                  }}
                />
              </View>
            )}

            <MenuItem
              label="Auto Offset Correction"
              hasArrow
              isOpen={openAutoOffset}
              icon={
                <MaterialCommunityIcons
                  name="wrench-outline"
                  size={18}
                  color="#555"
                />
              }
              onPress={() => setOpenAutoOffset(!openAutoOffset)}
            />
            {openAutoOffset && (
              <View style={{ paddingLeft: 32 }}>
                {[
                  "Tool Offset Log",
                  "Tool Offset Schedule",
                  "Work Offset Log",
                  "Work Offset Schedule",
                  "IOC",
                ].map((item, index) => (
                  <SubMenuItem
                    key={index}
                    label={item}
                    active={activeRoute === item}
                    onPress={() => {
                      toggleMenu();
                      navigation.navigate(item);
                    }}
                  />
                ))}

                {/* ✅ Divider after Auto Offset group */}
                <View
                  style={{
                    height: 1,
                    width: "100%",
                    backgroundColor: "#EAEAEA",
                    marginTop: 6,
                    alignSelf: "center",
                  }}
                />
              </View>
            )}

            <MenuItem
              label="Supply Chain Management"
              hasArrow
              isOpen={openSupplyChain}
              icon={
                <MaterialCommunityIcons
                  name="truck-outline"
                  size={18}
                  color="#555"
                />
              }
              onPress={() => setOpenSupplyChain(!openSupplyChain)}
            />

            {openSupplyChain && (
              <View style={{ paddingLeft: 32 }}>
                {["Barcode Traceability", "Operator", "RFID Traceability"].map(
                  (item, index) => (
                    <SubMenuItem
                      key={index}
                      label={item}
                      active={activeRoute === item}
                      onPress={() => {
                        toggleMenu();
                        navigation.navigate(item);
                      }}
                    />
                  )
                )}

                {/* ✅ Divider after Supply Chain group */}
                <View
                  style={{
                    height: 1,
                    width: "100%",
                    backgroundColor: "#EAEAEA",
                    marginTop: 6,
                    alignSelf: "center",
                  }}
                />
              </View>
            )}

            <MenuItem
              label="Work Orders"
              icon={
                <MaterialCommunityIcons
                  name="file-outline"
                  size={18}
                  color="#555"
                />
              }
            />

            <MenuItem
              label="Reports"
              icon={
                <MaterialCommunityIcons
                  name="chart-bar"
                  size={18}
                  color="#555"
                />
              }
            />

            <MenuItem
              label="Notifications"
              icon={
                <Ionicons name="notifications-outline" size={18} color="#555" />
              }
            />

            <MenuItem
              label="Safety & Security"
              hasArrow
              isOpen={openSafetySecurity}
              icon={
                <MaterialCommunityIcons
                  name="shield-lock-outline"
                  size={18}
                  color="#555"
                />
              }
              onPress={() => setOpenSafetySecurity(!openSafetySecurity)}
            />
            {openSafetySecurity && (
              <View style={{ paddingLeft: 32 }}>
                {/* ✅ SAFETY (WITH NESTED SUB ITEMS) */}
                <TouchableOpacity
                  onPress={() => setOpenSafety(!openSafety)}
                  style={{
                    paddingVertical: 10,
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "600",
                      color: "#222",
                      paddingLeft: 25,
                    }}
                  >
                    Safety
                  </Text>
                  <Ionicons
                    name={openSafety ? "chevron-down" : "chevron-up"}
                    size={16}
                    color="#888"
                  />
                </TouchableOpacity>

                {openSafety && (
                  <View style={{ paddingLeft: 44 }}>
                    {["Guidelines", "Reports", "Training"].map(
                      (item, index) => (
                        <SubMenuItem
                          key={index}
                          label={item}
                          active={activeRoute === item}
                          onPress={() => {
                            toggleMenu();
                            navigation.navigate(item);
                          }}
                        />
                      )
                    )}
                  </View>
                )}

                {/* ✅ SECURITY (NORMAL ITEM) */}
                <SubMenuItem
                  label="Security"
                  active={activeRoute === "Security"}
                  onPress={() => {
                    toggleMenu();
                    navigation.navigate("Security");
                  }}
                />

                {/* ✅ Divider */}
                <View
                  style={{
                    height: 1,
                    width: "85%",
                    backgroundColor: "#EAEAEA",
                    marginTop: 6,
                    alignSelf: "center",
                  }}
                />
              </View>
            )}
          </ScrollView>
        </Animated.View>
      )}
    </>
  );
}
