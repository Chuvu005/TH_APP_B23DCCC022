import React, { useEffect, useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SecondaryButton } from '../components/Buttons';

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

export default function ImageGalleryScreen() {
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
              const newIndex = Math.round(
                e.nativeEvent.contentOffset.x / screenWidth,
              );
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
  },
  modalHeader: {
    padding: 12,
    alignItems: 'center',
  },
  modalCounter: {
    color: '#fff',
    fontSize: 16,
  },
  fullImageWrapper: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullImage: {
    width: '90%',
    height: '80%',
    resizeMode: 'contain',
  },
  modalCloseButton: {
    alignSelf: 'center',
    marginVertical: 16,
    paddingHorizontal: 32,
  },
});


