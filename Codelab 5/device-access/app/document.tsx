// ===== TABLE OF CONTENTS =====
// 1.1 Import Section
// 1.2 Export Default Function
//   2.1 State
//   2.2 Functions
//   2.3 Main Render
// 1.3 Stylesheet Section

// 1.1 IMPORT SECTION
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import * as DocumentPicker from "expo-document-picker";

// 1.2 EXPORT DEFAULT FUNCTION
export default function DocumentScreen() {
  // 2.1 STATE
  const [document, setDocument] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);

  // 2.2 FUNCTIONS
  const pickDocument = async () => {
    // Tidak butuh permission, langsung tampilkan UI pemilih file
    const result = await DocumentPicker.getDocumentAsync();

    // Jika user tidak membatalkan, ambil file pertama dari array assets
    if (!result.canceled) {
      setDocument(result.assets[0]);
    }
  };

  // 2.3 MAIN RENDER
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Document Picker</Text>

      <Pressable style={styles.button} onPress={pickDocument}>
        <Text style={styles.buttonText}>Pick Document</Text>
      </Pressable>

      {document && (
        <View style={styles.infoBox}>
          <Text>Name: {document.name}</Text>
          <Text>Size: {document.size} bytes</Text>
          <Text>MIME Type: {document.mimeType}</Text>
          <Text>URI: {document.uri}</Text>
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
