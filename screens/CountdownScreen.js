import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  Vibration,
  View,
} from 'react-native';
import { PrimaryButton } from '../components/Buttons';

export default function CountdownScreen() {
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
          setMessage("Time's up");
          Vibration.vibrate(1000);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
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
        <Text>Nhập số giây</Text>
        <TextInput
          style={styles.input}
          value={secondsInput}
          onChangeText={setSecondsInput}
          placeholder="VD: 10"
          keyboardType="numeric"
        />
      </View>
      <PrimaryButton
        title={isRunning ? 'Đang đếm...' : 'Start'}
        onPress={startCountdown}
        disabled={isRunning}
      />
      <Text style={styles.countdownText}>Còn lại: {remaining} giây</Text>
      {message ? <Text style={styles.timeUpText}>{message}</Text> : null}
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
});


