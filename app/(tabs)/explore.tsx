import { useState } from 'react';
import { StyleSheet, View, Text, Pressable, ActivityIndicator, FlatList, SafeAreaView } from 'react-native';

export default function ExploreScreen() {
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=3');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('获取数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>🌐 网络请求</Text>
        <Text style={styles.subtitle}>点击按钮获取远程数据</Text>

        <Pressable style={styles.fetchButton} onPress={fetchPosts}>
          <Text style={styles.fetchButtonText}>获取文章</Text>
        </Pressable>

        {loading && <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 20 }} />}

        {posts.length > 0 && (
          <FlatList
            data={posts}
            renderItem={({ item }) => (
              <View style={styles.postItem}>
                <Text style={styles.postTitle}>{item.title}</Text>
              </View>
            )}
            keyExtractor={item => item.id.toString()}
            style={{ marginTop: 20, width: '100%' }}
          />
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 20,
  },
  fetchButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  fetchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  postItem: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    width: '100%',
  },
  postTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textTransform: 'capitalize',
  },
});
