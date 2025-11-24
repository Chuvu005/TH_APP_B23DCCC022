import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const POSTS_PAGE_SIZE = 10;

export default function ArticlesScreen() {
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
      const json = await res.json();
      if (replace) {
        setPosts(json);
      } else {
        setPosts((prev) => [...prev, ...json]);
      }
      setPage(pageToLoad);
    } catch (e) {
      Alert.alert('Lỗi', 'Không tải được bài viết');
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
    if (loadingMore || search.trim()) return;
    fetchPosts(page + 1);
  };

  const handleRefresh = () => {
    setRefreshing(true);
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
      {initialLoading ? (
        <ActivityIndicator style={{ marginTop: 16 }} />
      ) : (
        <FlatList
          data={filteredPosts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.postItem}>
              <Text style={styles.postTitle}>{item.title}</Text>
              <Text numberOfLines={2}>{item.body}</Text>
            </View>
          )}
          onEndReached={handleLoadMore}
          onEndReachedThreshold={0.5}
          ListFooterComponent={
            loadingMore ? <ActivityIndicator style={{ marginVertical: 8 }} /> : null
          }
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
          }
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
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 12,
    backgroundColor: '#fff',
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
});


