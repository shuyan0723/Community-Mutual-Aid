import { StyleSheet, View, Text, FlatList, SafeAreaView, Pressable } from 'react-native';
import { useState } from 'react';

const DATA = [
  { id: '1', emoji: '⚛️', name: 'React Native', category: '框架' },
  { id: '2', emoji: '💛', name: 'JavaScript', category: '语言' },
  { id: '3', emoji: '💙', name: 'TypeScript', category: '语言' },
  { id: '4', emoji: '🚀', name: 'Expo', category: '工具' },
  { id: '5', emoji: '🧭', name: 'React Navigation', category: '导航' },
  { id: '6', emoji: '🎨', name: 'Styled Components', category: '样式' },
  { id: '7', emoji: '🔄', name: 'Redux', category: '状态管理' },
  { id: '8', emoji: '⚡', name: 'Vite', category: '构建工具' },
];

export default function ListScreen() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>📋 技术栈列表</Text>
        <Text style={styles.subtitle}>点击列表项选中</Text>
      </View>

      <FlatList
        data={DATA}
        renderItem={({ item }) => (
          <Pressable
            style={[styles.item, selectedId === item.id && styles.itemSelected]}
            onPress={() => setSelectedId(item.id)}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.itemContent}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.category}>{item.category}</Text>
            </View>
          </Pressable>
        )}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    padding: 20,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  listContent: {
    padding: 15,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  itemSelected: {
    backgroundColor: '#E3F2FF',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  emoji: {
    fontSize: 32,
    marginRight: 15,
  },
  itemContent: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  category: {
    fontSize: 12,
    color: '#999',
    marginTop: 3,
  },
});
