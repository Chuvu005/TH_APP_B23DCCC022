import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import * as Location from 'expo-location';

const DEFAULT_LATITUDE = 21.046732510551642; // Hà Nội
const DEFAULT_LONGITUDE = 105.79222170282267;

export default function WeatherScreen() {
  const [cityName, setCityName] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loadingState, setLoadingState] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');
  const [currentLocation, setCurrentLocation] = useState(null);

  useEffect(() => {
    getCurrentLocation();
  }, []);

  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        const defaultLocation = { lat: DEFAULT_LATITUDE, lon: DEFAULT_LONGITUDE };
        setCurrentLocation(defaultLocation);
        fetchWeather(DEFAULT_LATITUDE, DEFAULT_LONGITUDE);
        return;
      }
      const location = await Location.getCurrentPositionAsync({});
      const { latitude, longitude } = location.coords;
      setCurrentLocation({ lat: latitude, lon: longitude });
      fetchWeather(latitude, longitude);
    } catch (error) {
      console.error('Error getting location:', error);
      const defaultLocation = { lat: DEFAULT_LATITUDE, lon: DEFAULT_LONGITUDE };
      setCurrentLocation(defaultLocation);
      fetchWeather(DEFAULT_LATITUDE, DEFAULT_LONGITUDE);
    }
  };

  const geocodeCity = async (city) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          city,
        )}&limit=1`,
      );
      const data = await response.json();
      if (data && data.length > 0) {
        return {
          lat: parseFloat(data[0].lat),
          lon: parseFloat(data[0].lon),
          display_name: data[0].display_name,
        };
      }
      return null;
    } catch (error) {
      console.error('Geocoding error:', error);
      return null;
    }
  };

  const fetchWeather = async (latitude, longitude) => {
    setLoadingState('loading');
    setErrorMessage('');
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,relative_humidity_2m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m`;
      const response = await fetch(url);
      const data = await response.json();
      if (data.current) {
        setWeatherData({
          temperature: data.current.temperature_2m,
          humidity:
            data.current.relative_humidity_2m ||
            (data.hourly &&
              data.hourly.relative_humidity_2m &&
              data.hourly.relative_humidity_2m[0]) ||
            0,
          windSpeed: data.current.wind_speed_10m,
          time: data.current.time,
        });
        setLoadingState('success');
      } else {
        throw new Error('Dữ liệu thời tiết không hợp lệ');
      }
    } catch (error) {
      console.error('Weather API error:', error);
      setErrorMessage('Không thể tải dữ liệu thời tiết');
      setLoadingState('error');
    }
  };

  const handleSearch = async () => {
    if (!cityName.trim()) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên thành phố');
      return;
    }
    setLoadingState('loading');
    setErrorMessage('');
    const geocodeResult = await geocodeCity(cityName.trim());
    if (geocodeResult) {
      await fetchWeather(geocodeResult.lat, geocodeResult.lon);
    } else {
      setErrorMessage('Không tìm thấy thành phố');
      setLoadingState('error');
    }
  };

  const handleUseCurrentLocation = () => {
    if (currentLocation) {
      fetchWeather(currentLocation.lat, currentLocation.lon);
    } else {
      getCurrentLocation();
    }
  };

  const getWeatherDescription = (temperature) => {
    if (temperature < 0) return 'Băng giá';
    if (temperature < 10) return 'Lạnh';
    if (temperature < 20) return 'Mát mẻ';
    if (temperature < 30) return 'Ấm áp';
    return 'Nóng';
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Tên thành phố</Text>
          <TextInput
            style={styles.input}
            value={cityName}
            onChangeText={setCityName}
            placeholder="Nhập tên thành phố"
            placeholderTextColor="#999"
          />
          <View style={styles.buttonRow}>
            <View style={styles.buttonCol}>
              <Text style={styles.button} onPress={handleSearch}>
                Tìm kiếm
              </Text>
            </View>
            <View style={styles.buttonCol}>
              <Text style={[styles.button, styles.buttonLocation]} onPress={handleUseCurrentLocation}>
                Vị trí hiện tại
              </Text>
            </View>
          </View>
        </View>

        {loadingState === 'loading' && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingText}>Đang tải...</Text>
          </View>
        )}

        {loadingState === 'error' && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>⚠️ {errorMessage}</Text>
          </View>
        )}

        {loadingState === 'success' && weatherData && (
          <View style={styles.weatherContainer}>
            <Text style={styles.title}>Thông tin thời tiết</Text>
            <View style={styles.weatherCard}>
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>Nhiệt độ</Text>
                <Text style={styles.weatherValue}>
                  {weatherData.temperature.toFixed(1)}°C
                </Text>
                <Text style={styles.weatherDescription}>
                  {getWeatherDescription(weatherData.temperature)}
                </Text>
              </View>
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>Độ ẩm</Text>
                <Text style={styles.weatherValue}>
                  {weatherData.humidity.toFixed(0)}%
                </Text>
              </View>
              <View style={styles.weatherItem}>
                <Text style={styles.weatherLabel}>Tốc độ gió</Text>
                <Text style={styles.weatherValue}>
                  {weatherData.windSpeed.toFixed(1)} km/h
                </Text>
              </View>
              <Text style={styles.timeText}>
                Cập nhật:{' '}
                {new Date(weatherData.time).toLocaleString('vi-VN')}
              </Text>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#eef2f7',
  },
  content: {
    padding: 20,
    paddingTop: 24,
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  buttonRow: {
    flexDirection: 'row',
    columnGap: 12,
  },
  buttonCol: {
    flex: 1,
  },
  button: {
    textAlign: 'center',
    backgroundColor: '#007AFF',
    color: '#fff',
    paddingVertical: 12,
    borderRadius: 8,
    fontWeight: '600',
  },
  buttonLocation: {
    backgroundColor: '#34C759',
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
  },
  errorContainer: {
    padding: 20,
    backgroundColor: 'rgba(255, 68, 68, 0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ff4444',
  },
  errorText: {
    color: '#ff4444',
    fontSize: 16,
    textAlign: 'center',
  },
  weatherContainer: {
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    lineHeight: 32,
    marginBottom: 16,
  },
  weatherCard: {
    backgroundColor: 'rgba(128, 128, 128, 0.08)',
    borderRadius: 12,
    padding: 20,
  },
  weatherItem: {
    marginBottom: 20,
    paddingVertical: 4,
  },
  weatherLabel: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 4,
  },
  weatherValue: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  weatherDescription: {
    fontSize: 16,
    opacity: 0.8,
  },
  timeText: {
    fontSize: 12,
    opacity: 0.6,
    marginTop: 12,
    textAlign: 'center',
  },
});


