import React, { useState, useEffect, useRef } from 'react';
import { View, TextInput, Button, ActivityIndicator, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { getFirestore, collection, getDocs, doc, setDoc } from 'firebase/firestore';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { app } from './config/firebase';
import * as FileSystem from 'expo-file-system'; // Add Expo FileSystem for file handling
import * as Sharing from 'expo-sharing'; // Add Expo Sharing for sharing the CSV
const db = getFirestore(app);

const GeoSearch = () => {
  const [latitude, setLatitude] = useState('');
  const [longitude, setLongitude] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const mapRef = useRef(null); // Reference for mapi
  const markersRef = useRef([]); // Ref to keep track of markers added to the map

  useEffect(() => {
    if (!mapRef.current) {
      try {
        // Initialize the map if not already initialized
        mapRef.current = L.map('leaflet-map', { center: [2.0469, 45.3182], zoom: 10 }); // Initial view (Mogadishu)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
        }).addTo(mapRef.current);

        // Load existing markers when the map initializes
        loadAndEnrichMarkers();
      } catch (err) {
        console.error('Error initializing map:', err);
      }
    }

    return () => {
      // Cleanup only if the map was initialized (when the component is unmounted)
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
        console.log('Map removed');
      }
    };
  }, []); // Runs once on mount

  const loadAndEnrichMarkers = async () => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, 'groundwaterData'));
      const markers = [];

      querySnapshot.forEach((doc) => {
        markers.push(doc.data());
      });

      const enrichedMarkers = await Promise.all(
        markers.map(async (markerData) => {
          try {
            const apiUrlGroundwater = `http://localhost:8080/groundwater/availability/location?latitude=$
            {encodeURIComponent(markerData.latitude)}&longitude=${encodeURIComponent(markerData.longitude)}`;
            const responseGroundwater = await fetch(apiUrlGroundwater);
            if (!responseGroundwater.ok) {
              throw new Error(`API Error: ${responseGroundwater.statusText}`);
            }
            const groundwaterData = await responseGroundwater.json();

            const apiUrlWaterQuality = `http://localhost:8080/api/water-quality/getQuality?lat=${encodeURIComponent
              (markerData.latitude)}&lon=${encodeURIComponent(markerData.longitude)}`;
            const responseWaterQuality = await fetch(apiUrlWaterQuality);
            if (!responseWaterQuality.ok) {
              throw new Error(`API Error: ${responseWaterQuality.statusText}`);
            }
            const waterQualityData = await responseWaterQuality.json();

            console.log('Water Quality Data:', waterQualityData);  // Debugging log to check the data

            // Calculate safetyStatus in the frontend based on turbidity and pH
            const safetyStatus = calculateSafetyStatus(waterQualityData.turbidity, waterQualityData.ph);

            const enrichedData = {
              ...markerData,
              availability: groundwaterData.availability || markerData.availability || 'N/A',
              recommendation: groundwaterData.recommendation || markerData.recommendation || 'N/A',
              turbidity: waterQualityData.turbidity || markerData.turbidity || 'N/A',
              pH: waterQualityData.ph || 'N/A', // Corrected to use 'ph' key
              safetyStatus: safetyStatus,
            };

            await saveDataToFirestore(enrichedData);

            return enrichedData;
          } catch (error) {
            console.error('Error enriching marker data:', error.message || error);
            return markerData; // Use Firestore data if API call fails
          }
        })
      );

      enrichedMarkers.forEach((markerData) => {
        placeMarkerOnMap(markerData);
      });
    } catch (error) {
      console.error('Error loading markers:', error.message || error);
    } finally {
      setLoading(false);
    }
  };
  const fetchGroundwaterForLocation = async () => {
    if (!latitude || !longitude) {
      alert('Please provide valid latitude and longitude.');
      return;
    }
  
    setLoading(true);
    try {
      const apiUrlGroundwater = `http://localhost:8080/groundwater/availability/location?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}`;
      console.log('Fetching Groundwater data from:', apiUrlGroundwater);
  
      // Fetch groundwater data
      const responseGroundwater = await fetch(apiUrlGroundwater);
      console.log('Groundwater Response Status:', responseGroundwater.status);  // Log status
      const groundwaterResponseText = await responseGroundwater.text();  // Get the raw text for logging
      console.log('Groundwater Response:', groundwaterResponseText);  // Log the full response for debugging
  
      // Now parse the JSON after logging
      if (!responseGroundwater.ok) {
        throw new Error(`Error fetching groundwater data: ${responseGroundwater.statusText}`);
      }
  
      const groundwaterData = JSON.parse(groundwaterResponseText);  // Parse the response text
      console.log("Groundwater Data:", groundwaterData);
  
      // Fetch water quality data
      const apiUrlWaterQuality = `http://localhost:8080/api/water-quality/getQuality?lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}`;
      console.log('Fetching Water Quality data from:', apiUrlWaterQuality);
  
      const responseWaterQuality = await fetch(apiUrlWaterQuality);
      console.log('Water Quality Response Status:', responseWaterQuality.status);  // Log status
      const waterQualityResponseText = await responseWaterQuality.text();  // Get the raw text for logging
      console.log('Water Quality Response:', waterQualityResponseText);  // Log the full response for debugging
  
      // Now parse the JSON after logging
      if (!responseWaterQuality.ok) {
        throw new Error(`Error fetching water quality data: ${responseWaterQuality.statusText}`);
      }
  
      const waterQualityData = JSON.parse(waterQualityResponseText);  // Parse the response text
      console.log("Water Quality Data:", waterQualityData);
  
      // Process the data
      const safetyStatus = checkSafetyConditions({
        turbidity: waterQualityData.turbidity || 0,
        ph: waterQualityData.PH || 7, 
        airQuality: waterQualityData.airQuality || {},
      });
  
      const enrichedData = {
        ...groundwaterData,
        ...waterQualityData,
        safetyStatus: safetyStatus,
        availability: groundwaterData.availability || 'N/A',
        recommendation: groundwaterData.recommendation || 'N/A',
        turbidity: waterQualityData.turbidity || 'N/A',
        pH: waterQualityData.pH || 'N/A',
      };
  
      console.log('Enriched Data:', enrichedData);  // Log enriched data before saving
  
      // Save data to Firestore
      await saveDataToFirestore(enrichedData);
  
      // After saving to Firestore, set the result
      setResult(enrichedData);
  
      // Place the marker on the map
      placeMarkerOnMap(enrichedData);
  
    } catch (error) {
      console.error('Error fetching data:', error.message || error);
      alert('Error fetching data. Please try again. See console for details.');
    } finally {
      setLoading(false);
    }
  };
  
  
  
  // Enhanced saveDataToFirestore with error handling
  const saveDataToFirestore = async (data) => {
    try {
      console.log('Saving data to Firestore:', data);  // Log data to be saved
      const docRef = doc(collection(db, 'groundwaterData'));
      await setDoc(docRef, data);
      console.log('Data saved to Firestore successfully.');
    } catch (error) {
      console.error('Error saving data to Firestore:', error);
      alert('Error saving data to Firestore. Please try again.');
    }
  };
  
  
  
  const placeMarkerOnMap = (data) => {
    const { latitude, longitude, availability, recommendation, turbidity, pH, safetyStatus } = data;
  
    console.log(`Placing marker at Latitude: ${latitude}, Longitude: ${longitude}`);  // Debug log
  
    if (mapRef.current) {
      // Check if a marker already exists at this location
      const existingMarker = markersRef.current.find(marker => 
        marker.getLatLng().lat === latitude && marker.getLatLng().lng === longitude
      );
  
      if (existingMarker) {
        console.log(`Marker already exists at Latitude: ${latitude}, Longitude: ${longitude}`);
        return;  // Exit if marker already exists
      }
  
      // Recenter the map to the new coordinates
      mapRef.current.setView([latitude, longitude], 12); // Adjust zoom level as needed
  
      const customIcon = L.icon({
        iconUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Map_marker_icon_%28location%29.svg/120px-Map_marker_icon_%28location%29.svg.png', 
        iconSize: [32, 32], 
        iconAnchor: [16, 32], 
        popupAnchor: [0, -32],
      });
  
      // Create the marker at the given latitude and longitude
      const marker = L.marker([latitude, longitude], { icon: customIcon }).addTo(mapRef.current);
  
      // Bind the popup with additional data
      marker.bindPopup(`
        <b>Groundwater Availability:</b> ${availability || 'Unknown'}%<br>
        <b>Recommendation:</b> ${recommendation || 'N/A'}<br>
        <b>Turbidity:</b> ${turbidity || 'N/A'} NTU<br>
        <b>pH Level:</b> ${pH || 'N/A'}<br>
        <b>Safety Status:</b> ${safetyStatus || 'Unknown'}<br>
      `);
  
      // Keep track of markers so you can clear them later if needed
      markersRef.current.push(marker);
    }
  };
  
  
  const generateCSV = (data) => {
    const headers = ['Latitude', 'Longitude', 'Availability', 'Recommendation', 'Turbidity', 'pH', 'Safety Status'];
    const csvRows = [headers];
    data.forEach((entry) => {
      const row = [
        entry.latitude,
        entry.longitude,
        entry.availability || 'N/A',
        entry.recommendation || 'N/A',
        entry.turbidity || 'N/A',
        entry.pH || 'N/A',
        entry.safetyStatus || 'Unknown',
      ];
      csvRows.push(row);
    });

    const csvString = csvRows.map(row => row.join(',')).join('\n');

    if (Platform.OS === 'web') {
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = 'groundwaterData.csv';
      link.click();
    } else {
      const fileUri = FileSystem.documentDirectory + 'groundwaterData.csv';
      FileSystem.writeAsStringAsync(fileUri, csvString)
        .then(() => {
          Sharing.shareAsync(fileUri);
        })
        .catch(err => {
          console.error('Error writing CSV file:', err);
        });
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.mapWrapper}>
        <View id="leaflet-map" style={styles.map}></View>
      </View>

      <View style={styles.inputWrapper}>
        <TextInput
          placeholder="Latitude"
          value={latitude}
          onChangeText={setLatitude}
          keyboardType="numeric"
          style={styles.input}
        />
        <TextInput
          placeholder="Longitude"
          value={longitude}
          onChangeText={setLongitude}
          keyboardType="numeric"
          style={styles.input}
        />
        <Button title="Search" onPress={fetchGroundwaterForLocation} />
        {loading && <ActivityIndicator />}
        
        {result && (
          <TouchableOpacity onPress={() => generateCSV([result])} style={styles.menuItem}>
            <Text style={styles.menuItemText}>Export as CSV</Text>
          </TouchableOpacity>
        )}
      </View>

      {result && (
        <View style={styles.panelContent}>
          {result.pH && <Text><b>pH:</b> {result.pH || 'N/A'}</Text>}
          {result.turbidity && <Text><b>Turbidity:</b> {result.turbidity || 'N/A'}</Text>}
          {result.safetyStatus && <Text><b>Safety Status:</b> {result.safetyStatus || 'Unknown'}</Text>}
          {result.availability && <Text><b>Groundwater Availability:</b> {result.availability}%</Text>}
          {result.recommendation && <Text><b>Recommendation:</b> {result.recommendation}</Text>}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  mapWrapper: { flex: 1, position: 'relative' },
  map: { flex: 1, height: 400 },
  inputWrapper: { padding: 10, zIndex: 1 },
  input: { height: 40, borderColor: '#ccc', borderWidth: 1, marginBottom: 10, paddingLeft: 8 },
  panelContent: { padding: 10 },
});

export default GeoSearch;
