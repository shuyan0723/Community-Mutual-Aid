import { StyleSheet, View, Text, Pressable, Animated, SafeAreaView } from 'react-native';
import { useState } from 'react';

export default function AnimateScreen() {
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scaleAnim] = useState(new Animated.Value(1));
  const [slideAnim] = useState(new Animated.Value(0));

  const runFadeAnimation = () => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start(() => fadeAnim.setValue(0));
  };

  const runScaleAnimation = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.5,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const runSlideAnimation = () => {
    Animated.sequence([
      Animated.timing(slideAnim, {
        toValue: 100,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>✨ 动画效果</Text>

        <View style={styles.demoRow}>
          <Animated.View style={[styles.box, { opacity: fadeAnim }]} />
          <Pressable style={styles.button} onPress={runFadeAnimation}>
            <Text style={styles.buttonText}>淡入</Text>
          </Pressable>
        </View>

        <View style={styles.demoRow}>
          <Animated.View style={[styles.box, { transform: [{ scale: scaleAnim }] }]} />
          <Pressable style={styles.button} onPress={runScaleAnimation}>
            <Text style={styles.buttonText}>缩放</Text>
          </Pressable>
        </View>

        <View style={styles.demoRow}>
          <Animated.View style={[styles.box, { transform: [{ translateX: slideAnim }] }]} />
          <Pressable style={styles.button} onPress={runSlideAnimation}>
            <Text style={styles.buttonText}>平移</Text>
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
    gap: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
  demoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  box: {
    width: 60,
    height: 60,
    backgroundColor: '#007AFF',
    borderRadius: 10,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
