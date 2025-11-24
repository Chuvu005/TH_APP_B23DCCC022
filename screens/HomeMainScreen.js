import React from 'react';
import {
  FlatList,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { PrimaryButton } from '../components/Buttons';

const items = [
  { id: '1', title: 'Item 1', description: 'Mô tả item 1' },
  { id: '2', title: 'Item 2', description: 'Mô tả item 2' },
  { id: '3', title: 'Item 3', description: 'Mô tả item 3' },
];

export default function HomeMainScreen({ navigation }) {
  const navigateToExercise = (screenName) => {
    navigation.navigate(screenName);
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      <ScrollView>
        <Text style={styles.screenTitle}>Home (Bài 7)</Text>

        <Text style={styles.sectionTitle}>Danh sách item (demo Stack)</Text>
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.homeItem}
              onPress={() =>
                navigation.navigate('HomeDetail', {
                  title: item.title,
                  description: item.description,
                })
              }
            >
              <Text style={styles.homeItemTitle}>{item.title}</Text>
              <Text>{item.description}</Text>
            </TouchableOpacity>
          )}
        />

        <Text style={styles.sectionTitle}>Mở các bài thực hành</Text>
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
      </ScrollView>
    </SafeAreaView>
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
});


