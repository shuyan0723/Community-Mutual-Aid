import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StyleSheet, View, Text, Pressable, Alert, Image, ScrollView, FlatList, TextInput, SafeAreaView } from 'react-native';

// 示例数据列表
const DATA = [
  { id: '1', title: 'React Native', emoji: '⚛️' },
  { id: '2', title: 'JavaScript', emoji: '💛' },
  { id: '3', title: 'TypeScript', emoji: '💙' },
  { id: '4', title: 'Expo', emoji: '🚀' },
  { id: '5', title: 'React Navigation', emoji: '🧭' },
];

const NAME_STORAGE_KEY = '@user_name';

export default function HomeScreen() {
  const [text, setText] = useState('');
  const [name, setName] = useState('用户');

  // 加载保存的名字
  useEffect(() => {
    loadName();
  }, []);

  // 从本地存储加载名字
  const loadName = async () => {
    try {
      const savedName = await AsyncStorage.getItem(NAME_STORAGE_KEY);
      if (savedName) {
        setName(savedName);
      }
    } catch (error) {
      console.error('加载名字失败:', error);
    }
  };

  // 保存名字到本地存储
  const saveName = async (newName: string) => {
    try {
      await AsyncStorage.setItem(NAME_STORAGE_KEY, newName);
      setName(newName);
    } catch (error) {
      console.error('保存名字失败:', error);
    }
  };

  // 清除保存的名字
  const clearName = async () => {
    try {
      await AsyncStorage.removeItem(NAME_STORAGE_KEY);
      setName('用户');
      setText('');
      Alert.alert('成功', '已清除保存的名字');
    } catch (error) {
      console.error('清除名字失败:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* 头部区域 */}
        <View style={styles.header}>
          <Text style={styles.title}>🎉 Hello {name}!</Text>
          <Text style={styles.subtitle}>欢迎来到 React Native</Text>
        </View>

        {/* 图片展示 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📷 图片组件</Text>
          <Image
            source={{ uri: 'https://picsum.photos/300/200' }}
            style={styles.image}
            resizeMode="cover"
          />
        </View>

        {/* 输入框 + 本地存储 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✏️ 设置你的名字</Text>
          <Text style={styles.storageHint}>💾 会自动保存到本地存储</Text>
          <TextInput
            style={styles.input}
            placeholder="请输入名字..."
            value={text}
            onChangeText={setText}
            onSubmitEditing={() => saveName(text || '用户')}
          />
          <View style={styles.buttonGroup}>
            <Pressable
              style={[styles.button, styles.buttonPrimary]}
              onPress={() => saveName(text || '用户')}>
              <Text style={styles.buttonText}>保存名字</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonDanger]}
              onPress={clearName}>
              <Text style={styles.buttonText}>重置</Text>
            </Pressable>
          </View>
        </View>

        {/* 按钮组 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔘 按钮交互</Text>
          <View style={styles.buttonGroup}>
            <Pressable
              style={[styles.button, styles.buttonPrimary]}
              onPress={() => Alert.alert('提示', '这是主要按钮')}>
              <Text style={styles.buttonText}>主要</Text>
            </Pressable>
            <Pressable
              style={[styles.button, styles.buttonSecondary]}
              onPress={() => Alert.alert('提示', '这是次要按钮')}>
              <Text style={[styles.buttonText, styles.buttonTextSecondary]}>次要</Text>
            </Pressable>
          </View>
        </View>

        {/* FlatList 列表 */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📋 技术栈列表</Text>
          <FlatList
            data={DATA}
            renderItem={({ item }) => (
              <View style={styles.listItem}>
                <Text style={styles.listEmoji}>{item.emoji}</Text>
                <Text style={styles.listTitle}>{item.title}</Text>
              </View>
            )}
            keyExtractor={item => item.id}
            scrollEnabled={false}
          />
        </View>

        {/* 信息卡片 */}
        <View style={styles.section}>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>📱 项目信息</Text>
            <Text style={styles.cardText}>创建日期: 2026年4月12日</Text>
            <Text style={styles.cardText}>框架: React Native + Expo</Text>
            <Text style={styles.cardText}>当前名字: {name}</Text>
            <Text style={styles.cardText}>💾 名字已保存到本地</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 30,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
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
  storageHint: {
    fontSize: 12,
    color: '#34C759',
    marginBottom: 10,
  },
  // 图片样式
  image: {
    width: '100%',
    height: 180,
    borderRadius: 8,
  },
  // 输入框样式
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 10,
    backgroundColor: '#fafafa',
  },
  // 按钮样式
  button: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonPrimary: {
    backgroundColor: '#007AFF',
    flex: 1,
  },
  buttonSecondary: {
    backgroundColor: '#f0f0f0',
    flex: 1,
    marginLeft: 10,
  },
  buttonDanger: {
    backgroundColor: '#FF3B30',
    flex: 1,
    marginLeft: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  buttonTextSecondary: {
    color: '#007AFF',
  },
  buttonGroup: {
    flexDirection: 'row',
  },
  // 列表样式
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 8,
  },
  listEmoji: {
    fontSize: 24,
    marginRight: 12,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  // 卡片样式
  card: {
    padding: 15,
    backgroundColor: '#f0f7ff',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#007AFF',
  },
  cardText: {
    fontSize: 14,
    color: '#555',
    marginBottom: 4,
  },
});
