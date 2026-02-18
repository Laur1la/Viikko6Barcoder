import { useState } from "react";
import { StyleSheet, Text, View, Button } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scannedData, setScannedData] = useState<string | null>(null);
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Camera permission is required</Text>
        <Button title="Grant permission" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8"],
        }}
        onBarcodeScanned={({ data, type }) => {
          if (!scanned) {
            setScanned(true);
            setScannedData(data);
          }
        }}
      />

      {scannedData && (
        <View style={styles.result}>
          <Text style={styles.text}>Scanned EAN:</Text>
          <Text style={styles.code}>{scannedData}</Text>
          <Button
            title="Scan Again"
            onPress={() => {
              setScanned(false);
              setScannedData(null);
            }}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  camera: {
    flex: 1,
  },
  result: {
    position: "absolute",
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
  },
  text: {
    fontSize: 18,
  },
  code: {
    fontSize: 22,
    fontWeight: "bold",
    marginVertical: 10,
  },
});
