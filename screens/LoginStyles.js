// screens/LoginStyles.js
import { StyleSheet } from "react-native";

export default StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: "cover",
    justifyContent: "center",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  brandContent: {
    alignItems: "center",
    marginBottom: 10,
  },
  welcomeHeading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "white",
    marginBottom: 5,
  },
  logo: {
    width: 200,
    height: 80,
    resizeMode: "contain",
    marginTop: 20,
    marginBottom: 10,
  },
  tagline: {
    alignItems: "center",
    marginTop: 10,
  },
  taglineText: {
    textAlign: "center",
    color: "#ffffffff",
    fontSize: 15,
    fontWeight: 400,
    marginBottom: 10,
  },
  loginCard: {
    backgroundColor: "rgba(20, 20, 20, 0.65)",
    padding: 25,
    borderRadius: 15,
    shadowColor: "#000",
    shadowRadius: 10,
    shadowOpacity: 0.5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 7,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#fff",
    marginTop: -10,
    marginBottom: 10,
  },
  loginSubtitle: {
    fontSize: 14,
    color: "#bbb",
    textAlign: "center",
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    color: "#ccc",
    marginBottom: 5,
  },
  inputWrapper: {
    borderRadius: 30,
    marginBottom: 12,
  },
  input: {
    paddingHorizontal: 15,
    paddingVertical: 12,
    color: "#fff",
  },
  formActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginVertical: 8,
  },
  rememberMe: {
    flexDirection: "row",
    alignItems: "center",
  },
  rememberText: {
    marginLeft: 8,
    fontSize: 14,
    color: "#fff",
  },
  forgotPassword: {
    color: "#00ADEF",
    fontSize: 14,
  },
  loginButton: {
    backgroundColor: "#00ADEF",
    paddingVertical: 15,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 10,
  },
  loginButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
  footerText: {
    color: "#ccc",
    textAlign: "center",
    marginTop: 15,
  },
  linkText: {
    color: "#00ADEF",
    fontWeight: "bold",
  },

  videoBackground: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  width: "100%",
  height: "100%",
  zIndex: -2,
},

videoOverlay: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0,0,0,0.35)", // soften the video
  zIndex: -1,
},

});
