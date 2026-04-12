import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StyleSheet, View, Text, Pressable, Image, TextInput, SafeAreaView } from 'react-native';

const NAME_STORAGE_KEY = '@user_name';

export default function HomeScreen() {
  const [text, setText] = useState('');
  const [name, setName] = useState('用户');

  const loadName = async () => {
    try {
      const savedName = await AsyncStorage.getItem(NAME_STORAGE_KEY);
      if (savedName) setName(savedName);
    } catch (error) {
      console.error('加载名字失败:', error);
    }
  };

  // 组件挂载时加载保存的名字
  useEffect(() => {
    loadName();
  }, []);

  const saveName = async (newName: string) => {
    try {
      await AsyncStorage.setItem(NAME_STORAGE_KEY, newName);
      setName(newName);
    } catch (error) {
      console.error('保存名字失败:', error);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={{ uri: 'https://picsum.photos/200' }}
          style={styles.image}
        />
        <Text style={styles.title}>👋 Hello {name}!</Text>
        <Text style={styles.subtitle}>欢迎来到 React Native</Text>

        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            placeholder="输入你的名字..."
            value={text}
            onChangeText={setText}
            onSubmitEditing={() => saveName(text || '用户')}
          />
          <Pressable
            style={styles.saveButton}
            onPress={() => saveName(text || '用户')}>
            <Text style={styles.saveButtonText}>保存</Text>
          </Pressable>
        </View>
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
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#007AFF',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 25,
  },
  inputRow: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  saveButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    borderRadius: 10,
    justifyContent: 'center',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
