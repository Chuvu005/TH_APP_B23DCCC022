import React, { useEffect, useRef, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  ActivityIndicator,
  Alert,
  Button,
  Dimensions,
  FlatList,
  Image,
  Modal,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Vibration,
} from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

const Stack = createNativeStackNavigator();
const HomeStack = createNativeStackNavigator();
const NewsStack = createNativeStackNavigator();
const ProfileStack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const PRIMARY_COLOR = '#4e73df';
const PRIMARY_DARK = '#2e59d9';
const DANGER_COLOR = '#e74a3b';

function PrimaryButton({ title, onPress, disabled, style }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.primaryButton,
        disabled && styles.primaryButtonDisabled,
        style,
      ]}
    >
      <Text style={styles.primaryButtonText}>{title}</Text>
    </TouchableOpacity>
  );
}

function SecondaryButton({ title, onPress, danger, style, textStyle }) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.secondaryButton,
        danger && styles.dangerButton,
        style,
      ]}
    >
      <Text
        style={[
          styles.secondaryButtonText,
          danger && styles.dangerButtonText,
          textStyle,
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

// ---------- Bài 1: Danh sách sinh viên ----------

const STUDENTS = Array.from({ length: 20 }).map((_, index) => ({
  id: index.toString(),
  name: `Sinh viên ${index + 1}`,
  age: 18 + (index % 5),
  className: `Lớp ${String.fromCharCode(65 + (index % 5))}`,
}));

function StudentListScreen() {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.studentItem}
      onPress={() => Alert.alert('Thông tin', `Bạn đã chọn: ${item.name}`)}
    >
      <Text style={styles.studentName}>{item.name}</Text>
      <Text style={styles.studentDetail}>Tuổi: {item.age}</Text>
      <Text style={styles.studentDetail}>Lớp: {item.className}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Danh sách sinh viên (Bài 1)</Text>
      <FlatList
        data={STUDENTS}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </SafeAreaView>
  );
}

// ---------- Bài 2: Form đăng nhập ----------

function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = () => {
    if (!username.trim()) {
      setError('Username không được để trống');
      return;
    }
    if (!password.trim()) {
      setError('Password không được để trống');
      return;
    }
    setError('');
    Alert.alert('Thông báo', 'Đăng nhập thành công');
    setUsername('');
    setPassword('');
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Đăng nhập (Bài 2)</Text>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Username</Text>
        <TextInput
          style={styles.input}
          value={username}
          onChangeText={setUsername}
          placeholder="Nhập username"
        />
      </View>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Password</Text>
        <TextInput
          style={styles.input}
          value={password}
          onChangeText={setPassword}
          placeholder="Nhập password"
          secureTextEntry
        />
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
      <PrimaryButton title="Login" onPress={handleLogin} />
    </SafeAreaView>
  );
}

// ---------- Bài 3: Đồng hồ đếm ngược ----------

function CountdownScreen() {
  const [secondsInput, setSecondsInput] = useState('');
  const [remaining, setRemaining] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [message, setMessage] = useState('');
  const intervalRef = useRef(null);

  const startCountdown = () => {
    const seconds = parseInt(secondsInput, 10);
    if (isNaN(seconds) || seconds <= 0) {
      Alert.alert('Lỗi', 'Vui lòng nhập số giây hợp lệ (>0)');
      return;
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    setRemaining(seconds);
    setMessage('');
    setIsRunning(true);
    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setIsRunning(false);
          setMessage("Time's up!");
          Vibration.vibrate([0, 500, 200, 500]);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopCountdown = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setIsRunning(false);
    setRemaining(0);
    setSecondsInput('');
    setMessage('');
  };

  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Đồng hồ đếm ngược (Bài 3)</Text>
      <View style={styles.formGroup}>
        <Text style={styles.label}>Nhập số giây</Text>
        <TextInput
          style={styles.input}
          value={secondsInput}
          onChangeText={setSecondsInput}
          placeholder="VD: 10"
          keyboardType="numeric"
          editable={!isRunning}
        />
      </View>
      <View style={styles.countdownButtonRow}>
        <PrimaryButton
          title={isRunning ? 'Đang đếm...' : 'Start'}
          onPress={startCountdown}
          disabled={isRunning}
          style={{ flex: 1, marginRight: 8 }}
        />
        {isRunning && (
          <SecondaryButton
            title="Dừng"
            onPress={stopCountdown}
            style={{ flex: 1 }}
          />
        )}
      </View>
      <Text style={styles.countdownText}>Còn lại: {remaining} giây</Text>
      {message ? <Text style={styles.timeUpText}>{message}</Text> : null}
    </SafeAreaView>
  );
}

// ---------- Bài 4: Ứng dụng To-Do ----------

const TODO_STORAGE_KEY = '@todo_items';

function TodoScreen() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const stored = await AsyncStorage.getItem(TODO_STORAGE_KEY);
        if (stored) {
          setTasks(JSON.parse(stored));
        }
      } catch (e) {
        console.log('Error loading tasks', e);
      } finally {
        setLoading(false);
      }
    };
    loadTasks();
  }, []);

  useEffect(() => {
    const saveTasks = async () => {
      try {
        await AsyncStorage.setItem(TODO_STORAGE_KEY, JSON.stringify(tasks));
      } catch (e) {
        console.log('Error saving tasks', e);
      }
    };
    if (!loading) {
      saveTasks();
    }
  }, [tasks, loading]);

  const handleAddTask = () => {
    if (!newTask.trim()) return;
    const task = {
      id: Date.now().toString(),
      title: newTask.trim(),
      completed: false,
    };
    setTasks((prev) => [task, ...prev]);
    setNewTask('');
  };

  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    );
  };

  const startEdit = (task) => {
    setEditingId(task.id);
    setEditingText(task.title);
  };

  const saveEdit = () => {
    if (!editingText.trim()) return;
    setTasks((prev) =>
      prev.map((t) => (t.id === editingId ? { ...t, title: editingText.trim() } : t)),
    );
    setEditingId(null);
    setEditingText('');
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const renderItem = ({ item }) => {
    const isEditing = item.id === editingId;
    return (
      <View style={styles.todoItem}>
        <View style={styles.todoContent}>
          <TouchableOpacity
            onPress={() => toggleComplete(item.id)}
            style={styles.todoCheckbox}
          >
            <Text style={styles.checkboxIcon}>
              {item.completed ? '✓' : '○'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => toggleComplete(item.id)}
            style={{ flex: 1 }}
          >
            <Text style={[styles.todoText, item.completed && styles.todoCompleted]}>
              {item.title}
            </Text>
          </TouchableOpacity>
        </View>
        <View style={styles.todoActions}>
          <SecondaryButton
            title="Sửa"
            onPress={() => startEdit(item)}
            style={{ marginRight: 8 }}
          />
          <SecondaryButton
            title="Xóa"
            danger
            onPress={() => deleteTask(item.id)}
          />
        </View>
        {isEditing && (
          <View style={styles.todoEditRow}>
            <TextInput
              style={styles.input}
              value={editingText}
              onChangeText={setEditingText}
            />
            <PrimaryButton title="Lưu" onPress={saveEdit} />
          </View>
        )}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>To-Do App (Bài 4)</Text>
      <View style={styles.todoInputRow}>
        <TextInput
          style={[styles.input, { flex: 1, marginRight: 8 }]}
          value={newTask}
          onChangeText={setNewTask}
          placeholder="Nhập công việc..."
        />
        <PrimaryButton title="Thêm" onPress={handleAddTask} style={{ marginTop: 0 }} />
      </View>
      {loading ? (
        <ActivityIndicator style={{ marginTop: 16 }} />
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={{ paddingBottom: 16 }}
          ListEmptyComponent={<Text>Chưa có công việc nào.</Text>}
        />
      )}
    </SafeAreaView>
  );
}

// ---------- Bài 5: Ứng dụng xem hình ảnh ----------

const IMAGE_URLS = [
  'https://picsum.photos/id/10/400/400',
  'https://picsum.photos/id/20/400/400',
  'https://picsum.photos/id/30/400/400',
  'https://picsum.photos/id/40/400/400',
  'https://picsum.photos/id/50/400/400',
  'https://picsum.photos/id/60/400/400',
  'https://picsum.photos/id/70/400/400',
  'https://picsum.photos/id/80/400/400',
  'https://picsum.photos/id/90/400/400',
];

function ImageGalleryScreen() {
  const [modalVisible, setModalVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [screenWidth, setScreenWidth] = useState(
    Dimensions.get('window').width,
  );
  const scrollRef = useRef(null);

  const openModal = (index) => {
    setCurrentIndex(index);
    setModalVisible(true);
  };

  useEffect(() => {
    if (modalVisible && scrollRef.current && screenWidth > 0) {
      scrollRef.current.scrollTo({
        x: currentIndex * screenWidth,
        y: 0,
        animated: false,
      });
    }
  }, [modalVisible, currentIndex, screenWidth]);

  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Xem hình ảnh (Bài 5)</Text>
      <FlatList
        data={IMAGE_URLS}
        keyExtractor={(_, index) => index.toString()}
        numColumns={3}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            style={styles.imageItem}
            onPress={() => openModal(index)}
          >
            <Image source={{ uri: item }} style={styles.imageThumb} />
          </TouchableOpacity>
        )}
      />

      <Modal visible={modalVisible} transparent={false} animationType="slide">
        <SafeAreaView
          style={styles.modalContainer}
          onLayout={(e) => setScreenWidth(e.nativeEvent.layout.width)}
        >
          <View style={styles.modalHeader}>
            <Text style={styles.modalCounter}>
              {currentIndex + 1} / {IMAGE_URLS.length}
            </Text>
          </View>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(e) => {
              const newIndex = Math.round(e.nativeEvent.contentOffset.x / screenWidth);
              setCurrentIndex(newIndex);
            }}
          >
            {IMAGE_URLS.map((url, index) => (
              <View
                key={index}
                style={[styles.fullImageWrapper, { width: screenWidth }]}
              >
                <Image source={{ uri: url }} style={styles.fullImage} />
              </View>
            ))}
          </ScrollView>
          <SecondaryButton
            title="Đóng"
            onPress={() => setModalVisible(false)}
            style={styles.modalCloseButton}
          />
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

// ---------- Bài 6: Gọi API thời tiết ----------
// Dùng Open-Meteo + geocoding Nominatim + vị trí hiện tại (expo-location)

const DEFAULT_LATITUDE = 21.046732510551642; // Hà Nội
const DEFAULT_LONGITUDE = 105.79222170282267;

function WeatherScreen() {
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
      <ScrollView contentContainerStyle={weatherStyles.content}>
        <View style={weatherStyles.inputGroup}>
          <Text style={weatherStyles.label}>Tên thành phố</Text>
          <TextInput
            style={weatherStyles.input}
            value={cityName}
            onChangeText={setCityName}
            placeholder="Nhập tên thành phố"
            placeholderTextColor="#999"
          />
          <View style={weatherStyles.buttonRow}>
            <TouchableOpacity
              style={weatherStyles.searchButton}
              onPress={handleSearch}
            >
              <Text style={weatherStyles.buttonText}>Tìm kiếm</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={weatherStyles.locationButton}
              onPress={handleUseCurrentLocation}
            >
              <Text style={weatherStyles.buttonText}>Vị trí hiện tại</Text>
            </TouchableOpacity>
          </View>
        </View>

        {loadingState === 'loading' && (
          <View style={weatherStyles.loadingContainer}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={weatherStyles.loadingText}>Đang tải...</Text>
          </View>
        )}

        {loadingState === 'error' && (
          <View style={weatherStyles.errorContainer}>
            <Text style={weatherStyles.errorText}>⚠️ {errorMessage}</Text>
          </View>
        )}

        {loadingState === 'success' && weatherData && (
          <View style={weatherStyles.weatherContainer}>
            <Text style={[styles.screenTitle, weatherStyles.title]}>
              Thông tin thời tiết
            </Text>
            <View style={weatherStyles.weatherCard}>
              <View style={weatherStyles.weatherItem}>
                <Text style={weatherStyles.weatherLabel}>Nhiệt độ</Text>
                <Text style={weatherStyles.weatherValue}>
                  {weatherData.temperature.toFixed(1)}°C
                </Text>
                <Text style={weatherStyles.weatherDescription}>
                  {getWeatherDescription(weatherData.temperature)}
                </Text>
              </View>
              <View style={weatherStyles.weatherItem}>
                <Text style={weatherStyles.weatherLabel}>Độ ẩm</Text>
                <Text style={weatherStyles.weatherValue}>
                  {weatherData.humidity.toFixed(0)}%
                </Text>
              </View>
              <View style={weatherStyles.weatherItem}>
                <Text style={weatherStyles.weatherLabel}>Tốc độ gió</Text>
                <Text style={weatherStyles.weatherValue}>
                  {weatherData.windSpeed.toFixed(1)} km/h
                </Text>
              </View>
              <Text style={weatherStyles.timeText}>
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

// ---------- Bài 8: Danh sách bài viết ----------

const POSTS_PAGE_SIZE = 10;

function ArticlesScreen() {
  const [posts, setPosts] = useState([]);
  const [page, setPage] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [initialLoading, setInitialLoading] = useState(true);

  const fetchPosts = async (pageToLoad = 0, replace = false) => {
    try {
      if (pageToLoad === 0) {
        setInitialLoading(true);
      } else {
        setLoadingMore(true);
      }
      const start = pageToLoad * POSTS_PAGE_SIZE;
      const url = `https://jsonplaceholder.typicode.com/posts?_start=${start}&_limit=${POSTS_PAGE_SIZE}`;
      const res = await fetch(url);
      if (!res.ok) {
        throw new Error('Không tải được bài viết');
      }
      const json = await res.json();
      if (replace) {
        setPosts(json);
      } else {
        setPosts((prev) => [...prev, ...json]);
      }
      setPage(pageToLoad);
    } catch (e) {
      Alert.alert('Lỗi', e.message || 'Không tải được bài viết');
    } finally {
      setInitialLoading(false);
      setLoadingMore(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchPosts(0, true);
  }, []);

  const handleLoadMore = () => {
    if (loadingMore || initialLoading || search.trim()) return;
    fetchPosts(page + 1);
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setSearch('');
    fetchPosts(0, true);
  };

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Bài viết (Bài 8)</Text>
      <TextInput
        style={styles.input}
        placeholder="Tìm kiếm theo tiêu đề..."
        value={search}
        onChangeText={setSearch}
      />
      <Text style={styles.postsCount}>
        {filteredPosts.length > 0 ? `Tìm thấy ${filteredPosts.length} bài viết` : 'Không tìm thấy bài viết'}
      </Text>
      {initialLoading ? (
        <ActivityIndicator style={{ marginTop: 16 }} size="large" color={PRIMARY_COLOR} />
      ) : (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.postItem}>
              <Text style={styles.postTitle}>{item.title}</Text>
              <Text numberOfLines={3} style={styles.postBody}>{item.body}</Text>
              <Text style={styles.postId}>ID: {item.id}</Text>
            </View>
          )}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loadingMore ? (
              <ActivityIndicator style={{ marginVertical: 16 }} color={PRIMARY_COLOR} />
            ) : null
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>Không tìm thấy bài viết nào.</Text>
          }
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={PRIMARY_COLOR}
            />
          }
        />
      )}
    </SafeAreaView>
  );
}

// ---------- Bài 7: Navigation 3 tab ----------

function HomeMainScreen({ navigation }) {
  const items = [
    { id: '1', title: 'Item 1', description: 'Mô tả item 1' },
    { id: '2', title: 'Item 2', description: 'Mô tả item 2' },
    { id: '3', title: 'Item 3', description: 'Mô tả item 3' },
  ];

  const navigateToExercise = (screenName) => {
    navigation.navigate(screenName);
  };

  const sections = [
    {
      id: 'header',
      type: 'header',
      title: 'Home (Bài 7)',
    },
    {
      id: 'section1',
      type: 'section',
      title: 'Danh sách item (demo Stack)',
    },
    {
      id: 'items',
      type: 'items',
      data: items,
    },
    {
      id: 'section2',
      type: 'section',
      title: 'Mở các bài thực hành',
    },
    {
      id: 'buttons',
      type: 'buttons',
    },
  ];

  const renderSection = ({ item }) => {
    if (item.type === 'header') {
      return <Text style={styles.screenTitle}>{item.title}</Text>;
    }
    if (item.type === 'section') {
      return <Text style={styles.sectionTitle}>{item.title}</Text>;
    }
    if (item.type === 'items') {
      return (
        <View>
          {item.data.map((homeItem) => (
            <TouchableOpacity
              key={homeItem.id}
              style={styles.homeItem}
              onPress={() =>
                navigation.navigate('HomeDetail', {
                  title: homeItem.title,
                  description: homeItem.description,
                })
              }
            >
              <Text style={styles.homeItemTitle}>{homeItem.title}</Text>
              <Text>{homeItem.description}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    }
    if (item.type === 'buttons') {
      return (
        <View style={styles.buttonsGrid}>
          <PrimaryButton
            title="Bài 1 - Sinh viên"
            onPress={() => navigateToExercise('StudentList')}
          />
          <PrimaryButton
            title="Bài 2 - Đăng nhập"
            onPress={() => navigateToExercise('Login')}
          />
          <PrimaryButton
            title="Bài 3 - Đếm ngược"
            onPress={() => navigateToExercise('Countdown')}
          />
          <PrimaryButton
            title="Bài 4 - To-Do"
            onPress={() => navigateToExercise('Todo')}
          />
          <PrimaryButton
            title="Bài 5 - Ảnh"
            onPress={() => navigateToExercise('Images')}
          />
          <PrimaryButton
            title="Bài 6 - Thời tiết"
            onPress={() => navigateToExercise('Weather')}
          />
        </View>
      );
    }
    return null;
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      <FlatList
        data={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderSection}
        scrollEnabled={true}
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </SafeAreaView>
  );
}

function HomeDetailScreen({ route }) {
  const { title, description } = route.params || {};
  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>{title}</Text>
      <Text>{description}</Text>
    </SafeAreaView>
  );
}

function HomeStackNavigator() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="HomeMain"
        component={HomeMainScreen}
        options={{ title: 'Home' }}
      />
      <HomeStack.Screen
        name="HomeDetail"
        component={HomeDetailScreen}
        options={{ title: 'Chi tiết' }}
      />
      <HomeStack.Screen
        name="StudentList"
        component={StudentListScreen}
        options={{ title: 'Bài 1 - Sinh viên' }}
      />
      <HomeStack.Screen
        name="Login"
        component={LoginScreen}
        options={{ title: 'Bài 2 - Đăng nhập' }}
      />
      <HomeStack.Screen
        name="Countdown"
        component={CountdownScreen}
        options={{ title: 'Bài 3 - Đếm ngược' }}
      />
      <HomeStack.Screen
        name="Todo"
        component={TodoScreen}
        options={{ title: 'Bài 4 - To-Do' }}
      />
      <HomeStack.Screen
        name="Images"
        component={ImageGalleryScreen}
        options={{ title: 'Bài 5 - Ảnh' }}
      />
      <HomeStack.Screen
        name="Weather"
        component={WeatherScreen}
        options={{ title: 'Bài 6 - Thời tiết' }}
      />
    </HomeStack.Navigator>
  );
}

function NewsStackNavigator() {
  return (
    <NewsStack.Navigator>
      <NewsStack.Screen
        name="Articles"
        component={ArticlesScreen}
        options={{ title: 'News' }}
      />
    </NewsStack.Navigator>
  );
}

function ProfileScreen() {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <Text style={styles.screenTitle}>Profile</Text>
      <Text>Đây là màn hình Profile đơn giản.</Text>
    </SafeAreaView>
  );
}

function ProfileStackNavigator() {
  return (
    <ProfileStack.Navigator>
      <ProfileStack.Screen
        name="ProfileMain"
        component={ProfileScreen}
        options={{ title: 'Profile' }}
      />
    </ProfileStack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{ headerShown: false, title: 'Home' }}
      />
      <Tab.Screen
        name="NewsTab"
        component={NewsStackNavigator}
        options={{ headerShown: false, title: 'News' }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileStackNavigator}
        options={{ headerShown: false, title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="auto" />
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    padding: 16,
    backgroundColor: '#eef2f7',
  },
  screenTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#111827',
  },
  // Bài 1
  studentItem: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  studentName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  studentDetail: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 2,
  },
  // Form & input
  formGroup: {
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginTop: 4,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
  errorText: {
    color: 'red',
    marginBottom: 8,
  },
  // Bài 3
  countdownText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
  },
  timeUpText: {
    marginTop: 8,
    fontSize: 18,
    color: 'red',
    fontWeight: 'bold',
  },
  countdownButtonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  // Bài 4 - cập nhật
  todoInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  todoItem: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: PRIMARY_COLOR,
  },
  todoContent: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  todoCheckbox: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    borderRadius: 6,
    backgroundColor: '#f3f4f6',
  },
  checkboxIcon: {
    fontSize: 18,
    fontWeight: 'bold',
    color: PRIMARY_COLOR,
  },
  todoText: {
    fontSize: 16,
  },
  todoCompleted: {
    textDecorationLine: 'line-through',
    color: '#888',
  },
  todoActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  todoEditRow: {
    marginTop: 8,
  },
  // Bài 5
  imageItem: {
    flex: 1 / 3,
    aspectRatio: 1,
    padding: 2,
  },
  imageThumb: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalHeader: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#1f2937',
  },
  modalCounter: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  modalCloseButton: {
    marginTop: 16,
    marginBottom: 16,
    marginHorizontal: 16,
  },
  fullImageWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: 350,
    height: 350,
    resizeMode: 'contain',
  },
  // Bài 6
  weatherBox: {
    marginTop: 16,
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
  },
  weatherTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  weatherInfo: {
    fontSize: 15,
    color: '#374151',
    marginTop: 6,
  },
  weatherDescription: {
    fontSize: 15,
    color: '#6b7280',
    marginTop: 10,
    fontStyle: 'italic',
  },
  // Bài 8
  postsCount: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 12,
  },
  postItem: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  postTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  postBody: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 6,
  },
  postId: {
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 6,
  },
  emptyText: {
    textAlign: 'center',
    color: '#9ca3af',
    marginTop: 24,
    fontSize: 16,
  },
  // Home (Bài 7)
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 16,
    marginBottom: 8,
  },
  homeItem: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  homeItemTitle: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  buttonsGrid: {
    gap: 8,
    marginTop: 8,
  },
  // Buttons
  primaryButton: {
    backgroundColor: PRIMARY_COLOR,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    elevation: 2,
  },
  primaryButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  primaryButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  secondaryButton: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryButtonText: {
    color: '#374151',
    fontWeight: '500',
  },
  dangerButton: {
    borderColor: DANGER_COLOR,
    backgroundColor: '#fef2f2',
  },
  dangerButtonText: {
    color: DANGER_COLOR,
  },
});

const weatherStyles = StyleSheet.create({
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
    gap: 12,
  },
  searchButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  locationButton: {
    flex: 1,
    backgroundColor: '#34C759',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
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
  },
  weatherCard: {
    backgroundColor: 'rgba(128, 128, 128, 0.08)',
    borderRadius: 12,
    padding: 20,
    marginTop: 12,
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
