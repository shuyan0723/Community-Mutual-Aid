import { StyleSheet, View, Text, Switch, Image, SafeAreaView } from 'react-native';
import { useState } from 'react';

export default function ProfileScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={{ uri: 'https://i.pravatar.cc/150?img=12' }}
          style={styles.avatar}
        />
        <Text style={styles.userName}>开发者</Text>
        <Text style={styles.userEmail}>developer@example.com</Text>

        <View style={styles.settings}>
          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>🌙 深色模式</Text>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#d1d1d6', true: '#007AFF' }}
            />
          </View>

          <View style={styles.settingItem}>
            <Text style={styles.settingLabel}>🔔 推送通知</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#d1d1d6', true: '#007AFF' }}
            />
          </View>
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
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  userName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 5,
  },
  userEmail: {
    fontSize: 14,
    color: '#999',
    marginBottom: 30,
  },
  settings: {
    width: '100%',
    gap: 15,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
  },
  settingLabel: {
    fontSize: 16,
    color: '#333',
  },
});
