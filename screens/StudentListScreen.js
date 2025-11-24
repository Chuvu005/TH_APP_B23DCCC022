import React from 'react';
import {
  Alert,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const STUDENTS = Array.from({ length: 20 }).map((_, index) => ({
  id: index.toString(),
  name: `Sinh viên ${index + 1}`,
  age: 18 + (index % 5),
  className: `Lớp ${String.fromCharCode(65 + (index % 5))}`,
}));

export default function StudentListScreen() {
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.studentItem}
      onPress={() => Alert.alert('Thông tin', `Bạn đã chọn: ${item.name}`)}
    >
      <Text style={styles.studentName}>{item.name}</Text>
      <Text>Tuổi: {item.age}</Text>
      <Text>Lớp: {item.className}</Text>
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
});


