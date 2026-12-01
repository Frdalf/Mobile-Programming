// ===== TABLE OF CONTENTS =====
// 1.1 Import Section
// 1.2 Export Default Function
//   2.1 State & Hooks
//   2.2 Functions
//   2.3 Conditional Rendering
//   2.4 Main Render
// 1.3 Stylesheet Section

// 1.1 IMPORT SECTION
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";

// 1.2 EXPORT DEFAULT FUNCTION
export default function CameraScreen() {
  // 2.1 STATE & HOOKS
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>("front");

  // 2.2 FUNCTIONS
  // CODELAB-3: ganti antara kamera depan dan belakang
  const toggleCameraFacing = () => {
    setFacing((current) => (current === "back" ? "front" : "back"));
  };

  // 2.3 CONDITIONAL RENDERING
  // Permission masih loading
  if (!permission) {
    return <View />;
  }

  // Permission belum diberikan
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Aplikasi membutuhkan akses kamera</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Grant Permission</Text>
        </Pressable>
      </View>
    );
  }

  // 2.4 MAIN RENDER
  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} />

      <Pressable style={styles.button} onPress={toggleCameraFacing}>
        <Text style={styles.buttonText}>Flip Camera</Text>
      </Pressable>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  title: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },

  camera: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },

  preview: {
    flex: 1,
    borderRadius: 12,
  },

  button: {
    backgroundColor: "#222",
    padding: 16,
    borderRadius: 10,
    marginTop: 16,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  },
});
