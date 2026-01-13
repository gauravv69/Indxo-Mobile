// screens/MachineDashboardStyles.js
import { StyleSheet, Dimensions } from "react-native";
const screenWidth = Dimensions.get("window").width;

export default StyleSheet.create({
  container: { padding: 16, backgroundColor: "#f4f5f8" },

  topHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#111",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 30,
    marginTop: 10,
    marginBottom: 10,
  },
  logo: { width: 75, height: 28, resizeMode: "contain" },
  headerIcons: { flexDirection: "row", gap: 12 },
  headerIconWrapper: {
    backgroundColor: "#222",
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },

  profileImage: {
    width: 24, // ✅ smaller size
    height: 24,
    borderRadius: 14, // ✅ keeps it perfectly round
    marginLeft: -2,
    borderWidth: 0,
    marginTop: 4, // ✅ removes border completely
  },

  profileBlurWrap: {
    position: "absolute",
    top: 60,
    right: 10,
    borderRadius: 20,
    overflow: "hidden",
    zIndex: 9999,
  },

  profilePopup: {
    width: 230,
    padding: 16,
    borderRadius: 20,
  },

  profileTopLogoWrap: {
    marginBottom: 6,
  },

  profileTopLogo: {
    width: 35,
    height: 35,
    resizeMode: "contain",
  },

  profileName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 4,
  },

  profileEmail: {
    color: "#EAEAFF",
    fontSize: 12,
    marginTop: 2,
  },

  profileRole: {
    color: "#fff",
    fontSize: 13,
    marginVertical: 6,
  },

  profileItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 10,
  },

  profileItemText: {
    color: "#fff",
    fontSize: 14,
  },

  profileClose: {
    marginTop: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "center",
  },

  headerCard: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
    marginBottom: -10,
  },
  title: { fontSize: 19, fontWeight: "600", color: "#333" },
  subtitle: { fontSize: 13, color: "#777", marginBottom: 16 },

  dashboardIcons: { flexDirection: "row", gap: 10 },
  dashboardIconWrapper: {
    backgroundColor: "#f9f9f9",
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 4,
    elevation: 3,
  },

  cardsWrapper: { gap: 14 },
  metricCard: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 16,
  },
  metricTopRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  metricValue: { fontSize: 24, fontWeight: "700", color: "#333" },
  metricLabel: { fontSize: 14, color: "#555", marginTop: 4 },
  metricTrendWrapper: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  metricCarouselContainer: {
    marginTop: 20,
  },

  metricRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  metricLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  metricRight: {
    alignItems: "flex-end",
  },

  trendBox: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginRight: 6,
  },
  trendValue: { fontWeight: "600", fontSize: 12 },
  trendLabel: { fontSize: 12, color: "#777" },

  timelineCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  summaryBox: { alignItems: "center" },
  summaryValue: { fontSize: 18, fontWeight: "700", color: "#222" },
  summaryLabel: { fontSize: 12, color: "#777" },

  divider: { height: 1, backgroundColor: "#eee", marginVertical: 12 },

  machineLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
    marginTop: 10,
  },

  //Machine Operatrion Timeline
  timeRangeRow: { flexDirection: "row", justifyContent: "space-between" },
  timeRangeText: { fontSize: 12, color: "#555" },
  timeRight: { fontSize: 12, fontWeight: "600" },

  timeFilters: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginVertical: 8,
  },
  timeFilterBtn: { fontSize: 13, fontWeight: "500", color: "#1976D2" },

  timelineBar: {
    flexDirection: "row",
    height: 18,
    borderRadius: 10,
    overflow: "hidden",
    marginVertical: 12,
  },
  segment: { height: "100%" },

  timelineTimes: { flexDirection: "row", justifyContent: "space-between" },
  timeLabel: { fontSize: 11, color: "#777", margin: 10 },

  sliderContainer: {
    marginTop: 8,
    marginBottom: 10,
  },
  sliderLabel: {
    fontSize: 13,
    fontWeight: "500",
    textAlign: "right",
    marginBottom: 5,
    color: "#444",
  },
  legendWrapper: {
    flexDirection: "row",
    flexWrap: "wrap", // 🔥 Allows items to break line if needed
    justifyContent: "center",
    width: "100%",
    marginTop: 5,
    gap: 10,
    marginBottom: 5,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 5,
    marginBottom: 6,
  },
  legendDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 4,
  },
  legendText: {
    fontSize: 12,
    color: "#555",
  },

  timelineHeaderContainer: {
    backgroundColor: "#F4F5F8",
    paddingVertical: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: -5,
  },

  timelineTitleWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  timelineHeaderIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  headerCircle: {
    width: 25,
    height: 25,
    borderRadius: 15,
    backgroundColor: "#FFFFFF",
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 1,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
    marginRight: -1,
  },

  timelineTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    top: -1,
    marginLeft: -8,
    marginTop: 4,
  },

  timelineGradientBar: {
    width: 4,
    height: 18,
    borderRadius: 4,
    marginTop: 1,
    marginRight: 8,
  },

  utilizationCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  utilizationTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    top: -1,
    marginLeft: -8,
    marginTop: 4,
  },

  centerText: {
    position: "absolute",
    top: 95, // Adjust if needed
    left: "50%",
    transform: [{ translateX: -35 }],
    alignItems: "center",
  },

  centerValue: { fontSize: 22, fontWeight: "700", color: "#333" },
  centerLabel: { fontSize: 12, color: "#777" },

  donutCenter: {
    position: "absolute",
    width: 110,
    height: 110,
    backgroundColor: "#fff",
    borderRadius: 55,
    alignSelf: "center",
    top: "50%",
    left: "50%",
    transform: [
      { translateX: -55 }, // Half width (110/2)
      { translateY: -55 }, // Half height (110/2)
    ],
    zIndex: 1,
  },

  centerText: {
    position: "absolute",
    alignSelf: "center",
    top: "50%",
    left: "50%",
    transform: [
      { translateX: -35 }, // Adjust small shift so text looks visually aligned
      { translateY: -10 },
    ],
    alignItems: "center",
    zIndex: 2,
  },

  centerValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
  },

  centerLabel: {
    fontSize: 12,
    color: "#888",
  },

  centerText: {
    position: "absolute",
    top: 75,
    left: (screenWidth - 40) / 4 + 25,
    alignItems: "center",
    zIndex: 2,
  },

  centerValue: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
  },

  centerLabel: {
    fontSize: 12,
    color: "#888",
  },

  performanceCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  performanceHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#F4F5F8",
    padding: 10,
    borderRadius: 12,
  },

  gradientLine: {
    width: 4,
    height: 18,
    borderRadius: 4,
    marginRight: 8,
  },

  performanceTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    top: -1,
    marginLeft: -140,
    marginTop: 4,
  },

  roundIcon: {
    width: 25,
    height: 25,
    borderRadius: 15,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },

  chartContainer: {
    marginTop: 15,
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 5,
    shadowColor: "#000",
    shadowOpacity: 0.02,
    shadowRadius: 4,
  },

  // -----------------------------
  // ---------- STOP REASONS CARD ----------
  stopCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  stopHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F4F5F8",
    padding: 10,
    borderRadius: 12,
    marginBottom: 15,
  },

  headerLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  leftGradientBar: {
    width: 4,
    height: 18,
    borderRadius: 4,
    marginRight: 8,
  },

  stopTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginLeft: -4,
  },

  roundIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
  },

  stopChartBox: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 15,
    paddingTop: 25,
    paddingBottom: 10,
    overflow: "hidden", // ← FIXED
  },

  stopTooltip: {
    position: "absolute",
    left: 110,
    top: 15,
    backgroundColor: "rgba(0,0,0,0.85)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    zIndex: 20,
  },

  stopTooltipTitle: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },

  stopTooltipValue: {
    color: "#fff",
    fontSize: 12,
    marginTop: 2,
  },

  // MACHINE STATUS CARD
  machineStatusCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
  },

  machineHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F4F5F8",
    padding: 10,
    borderRadius: 12,
    marginBottom: 4,
  },

  machineTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginLeft: -4,
  },

  machineBox: {
    padding: 20,
    borderRadius: 15,
    marginTop: 8,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 4,
    backgroundColor: "#fff",
  },

  machineName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333",
    marginTop: 10,
  },

  machineStatus: {
    fontSize: 14,
    fontWeight: "500",
    color: "#444",
  },

  sinceLabel: {
    fontSize: 12,
    color: "#666",
  },

  sinceValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  machineRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center", // centers BOTH blocks vertically
  },

  leftBlock: {
    flexDirection: "column",
    justifyContent: "center",
  },

  rightBlock: {
    flexDirection: "column",
    justifyContent: "center", // ← THIS is the key
    alignItems: "flex-end",
  },

  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },

  // ALERT CARD
  alertCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },

  alertHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F4F5F8",
    padding: 10,
    borderRadius: 12,
    marginBottom: 22,
  },

  alertTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
    marginLeft: -4,
  },

  alertRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },

  alertIconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
    borderWidth: 1.5,
  },

  alertTitleText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#333",
  },

  alertDesc: {
    fontSize: 13,
    color: "#666",
    marginTop: 3,
  },

  alertTime: {
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
    marginTop: 5,
  },

  alertDivider: {
    height: 1,
    backgroundColor: "#EAEAEA",
    marginVertical: 10,
  },

  // Machine Event
  eventsCard: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
    marginTop: 10,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 3,
  },

  eventsHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#F4F5F8",
    padding: 10,
    borderRadius: 12,
    marginBottom: 15,
  },

  eventsTitle: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },

  eventTableHeader: {
    flexDirection: "row",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: "#E5E5E5",
  },

  eventHeaderText: {
    width: 120,
    fontSize: 13,
    fontWeight: "700",
    color: "#666",
    textAlign: "center",
  },

  eventRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderColor: "#F0F0F0",
  },

  eventCell: {
    width: 120,
    fontSize: 13,
    color: "#444",
    textAlign: "center",
  },

  statusPill: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 14,
    alignSelf: "center",
  },

  statusPillText: {
    fontSize: 12,
    fontWeight: "500",
    color: "#fff",
  },

  eventCellWrapper: {
    width: 120, // same width as other columns
    justifyContent: "center",
    alignItems: "center", // centers the pill horizontally
  },

  // Footer
  footerContainer: {
    width: "100%",
    backgroundColor: "#0D0D0D", // dark footer like screenshot
    paddingVertical: 12,
    justifyContent: "center",
    alignItems: "center",
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },

  footerText: {
    color: "#E0E0E0",
    fontSize: 12,
    textAlign: "center",
  },

  // Slide Menu

  floatingMenuBtn: {
    position: "absolute",
    left: -16,
    top: 86,
    width: 45,
    height: 50,

    // ✅ GLASS TRANSPARENT BUTTON
    backgroundColor: "#fff",

    borderTopRightRadius: 35,
    borderBottomRightRadius: 35,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 25,

    // ✅ TRANSPARENT BLUE BORDER
    borderColor: "rgba(0, 0, 0, 0.6)",

    // ✅ SOFT BLUE GLOW
    shadowColor: "rgba(0, 0, 0, 1)",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.35,
    shadowRadius: 12,

    // ✅ ANDROID GLOW
    elevation: 10,
  },

  slideMenu: {
    position: "absolute",
    top: 86,
    bottom: 46,
    left: 0,
    width: 260,
    backgroundColor: "#ffffffff",
    paddingTop: 10,
    paddingBottom: 25,
    paddingHorizontal: 12,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,

    // ✅ THIS IS THE ONLY IMPORTANT ADDITION
    shadowOffset: {
      width: 0,
      height: 3, // removes top shadow only
    },

    elevation: 20,
    zIndex: 9999,
  },

  menuItem: {
    color: "#222",
    fontSize: 18,
    marginBottom: 22,
    fontWeight: "500",
  },
});
