import { StyleSheet, View, Text, PanResponder, Animated, SafeAreaView } from 'react-native';
import { useState, useRef } from 'react';

export default function GestureScreen() {
  const pan = useRef(new Animated.ValueXY()).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], { useNativeDriver: false }),
      onPanResponderRelease: () => {
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      },
    })
  ).current;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>👆 手势交互</Text>
        <Text style={styles.subtitle}>拖拽下面的方块</Text>

        <Animated.View
          {...panResponder.panHandlers}
          style={[styles.draggable, { transform: [{ translateX: pan.x }, { translateY: pan.y }] }]}
        >
          <Text style={styles.draggableText}>拖我</Text>
        </Animated.View>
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
    marginBottom: 50,
  },
  draggable: {
    width: 120,
    height: 120,
    backgroundColor: '#FFD60A',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  draggableText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
});
