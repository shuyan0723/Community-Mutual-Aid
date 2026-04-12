import { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, Pressable, ActivityIndicator, FlatList, Animated } from 'react-native';

export default function ExploreScreen() {
  const [loading, setLoading] = useState(false);
  const [posts, setPosts] = useState<any[]>([]);
  const [fadeAnim] = useState(new Animated.Value(0));

  // 获取网络数据
  const fetchPosts = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('获取数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  // 淡入动画
  const fadeIn = () => {
    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  };

  return (
    <ScrollView style={styles.container}>
      {/* 头部 */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🚀 探索更多功能</Text>
        <Text style={styles.headerSubtitle}>网络请求 · 动画 · 交互</Text>
      </View>

      {/* 网络请求区域 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🌐 网络请求</Text>
        <Text style={styles.sectionDesc}>点击按钮获取远程数据</Text>

        <Pressable style={styles.fetchButton} onPress={fetchPosts}>
          <Text style={styles.fetchButtonText}>获取文章列表</Text>
        </Pressable>

        {loading && (
          <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 15 }} />
        )}

        {posts.length > 0 && (
          <FlatList
            data={posts}
            renderItem={({ item }) => (
              <View style={styles.postItem}>
                <Text style={styles.postTitle}>{item.title}</Text>
                <Text style={styles.postBody}>{item.body}</Text>
              </View>
            )}
            keyExtractor={item => item.id.toString()}
            scrollEnabled={false}
            style={{ marginTop: 15 }}
          />
        )}
      </View>

      {/* 动画区域 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>✨ 动画效果</Text>
        <Text style={styles.sectionDesc}>Animated API 基础动画</Text>

        <View style={styles.animationDemo}>
          <Animated.View
            style={[
              styles.animatedBox,
              {
                opacity: fadeAnim,
                transform: [
                  {
                    scale: fadeAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: [0.5, 1],
                    }),
                  },
                ],
              },
            ]}
          >
            <Text style={styles.animatedText}>🎬</Text>
          </Animated.View>

          <Pressable style={styles.animButton} onPress={fadeIn}>
            <Text style={styles.animButtonText}>播放动画</Text>
          </Pressable>
        </View>
      </View>

      {/* 计数器示例 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔢 状态管理示例</Text>
        <CounterDemo />
      </View>

      {/* 平台信息 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📱 平台信息</Text>
        <PlatformInfo />
      </View>
    </ScrollView>
  );
}

// 计数器组件
function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.counterContainer}>
      <Text style={styles.countText}>{count}</Text>
      <View style={styles.counterButtons}>
        <Pressable
          style={[styles.counterBtn, styles.counterBtnMinus]}
          onPress={() => setCount(c => c - 1)}>
          <Text style={styles.counterBtnText}>-</Text>
        </Pressable>
        <Pressable
          style={[styles.counterBtn, styles.counterBtnPlus]}
          onPress={() => setCount(c => c + 1)}>
          <Text style={styles.counterBtnText}>+</Text>
        </Pressable>
      </View>
    </View>
  );
}

// 平台信息组件
function PlatformInfo() {
  const [platform, setPlatform] = useState('Web');

  return (
    <View style={styles.platformContainer}>
      <Text style={styles.platformText}>当前平台: {platform}</Text>
      <Text style={styles.platformHint}>试试在手机或模拟器上运行</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#007AFF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 5,
  },
  section: {
    margin: 15,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  sectionDesc: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  // 网络请求样式
  fetchButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  fetchButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  postItem: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
  },
  postTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
    textTransform: 'capitalize',
  },
  postBody: {
    fontSize: 12,
    color: '#666',
    lineHeight: 18,
  },
  // 动画样式
  animationDemo: {
    alignItems: 'center',
    paddingVertical: 20,
  },
  animatedBox: {
    width: 100,
    height: 100,
    backgroundColor: '#FFD60A',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
  },
  animatedText: {
    fontSize: 40,
  },
  animButton: {
    backgroundColor: '#FFD60A',
    paddingVertical: 10,
    paddingHorizontal: 25,
    borderRadius: 20,
  },
  animButtonText: {
    color: '#000',
    fontSize: 14,
    fontWeight: '600',
  },
  // 计数器样式
  counterContainer: {
    alignItems: 'center',
    paddingVertical: 15,
  },
  countText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 15,
  },
  counterButtons: {
    flexDirection: 'row',
    gap: 15,
  },
  counterBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterBtnMinus: {
    backgroundColor: '#FF3B30',
  },
  counterBtnPlus: {
    backgroundColor: '#34C759',
  },
  counterBtnText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
  },
  // 平台信息样式
  platformContainer: {
    alignItems: 'center',
    paddingVertical: 10,
  },
  platformText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  platformHint: {
    fontSize: 12,
    color: '#999',
    marginTop: 5,
  },
});
