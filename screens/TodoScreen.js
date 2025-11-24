import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { PrimaryButton, SecondaryButton } from '../components/Buttons';

const TODO_STORAGE_KEY = '@todo_items';

export default function TodoScreen() {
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
        <Text
          style={[styles.todoText, item.completed && styles.todoCompleted]}
          onPress={() => toggleComplete(item.id)}
        >
          {item.title}
        </Text>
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
  todoInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  todoItem: {
    backgroundColor: '#fff',
    padding: 8,
    borderRadius: 8,
    marginBottom: 8,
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
    marginTop: 4,
  },
  todoEditRow: {
    marginTop: 8,
  },
});


