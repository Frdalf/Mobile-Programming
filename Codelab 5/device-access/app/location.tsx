// ===== TABLE OF CONTENTS =====
// 1.1 Import Section
// 1.2 Export Default Function
//   2.1 State
//   2.2 Functions
//   2.3 Main Render
// 1.3 Stylesheet Section

// 1.1 IMPORT SECTION
import { useState } from "react";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import * as Location from "expo-location";

// 1.2 EXPORT DEFAULT FUNCTION
export default function LocationScreen() {
  // 2.1 STATE
  const [location, setLocation] = useState<Location.LocationObject | null>(null);

  // 2.2 FUNCTIONS
  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();

    if (status !== "granted") {
      Alert.alert("Error", "Permission denied");
      return;
    }

    // CODELAB-1: ambil posisi perangkat lalu simpan ke state
    const currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation);
  };

  // 2.3 MAIN RENDER
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Location / GPS</Text>

      <Pressable style={styles.button} onPress={getLocation}>
        <Text style={styles.buttonText}>Get Location</Text>
      </Pressable>

      {location && (
        <View style={styles.infoBox}>
          <Text>Latitude: {location.coords.latitude}</Text>
          <Text>Longitude: {location.coords.longitude}</Text>
          <Text>Accuracy: {location.coords.accuracy} m</Text>
        </View>
      )}
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },

  button: {
    backgroundColor: "#222",
    padding: 16,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  },

  infoBox: {
    marginTop: 24,
    padding: 16,
    backgroundColor: "#eee",
    borderRadius: 10,
    gap: 6,
  },
});
