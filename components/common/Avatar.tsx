import React from 'react';
import { Image, View, StyleSheet, Text } from 'react-native';
import { Colors, BorderRadius, FontSizes } from '@/constants/colors';

interface AvatarProps {
  uri?: string;
  size?: number;
  name?: string;
  borderColor?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  uri,
  size = 40,
  name,
  borderColor,
}) => {
  const avatarStyle = {
    width: size,
    height: size,
    borderRadius: size / 2,
    borderWidth: borderColor ? 2 : 0,
    borderColor: borderColor,
  };

  if (uri) {
    return <Image source={{ uri }} style={[styles.avatar, avatarStyle]} />;
  }

  // 生成首字母头像
  const initial = name?.charAt(0) || '?';

  return (
    <View style={[styles.placeholder, avatarStyle]}>
      <Text style={[styles.initial, { fontSize: size * 0.4 }]}>
        {initial}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
    backgroundColor: Colors.border,
  },
  placeholder: {
    backgroundColor: Colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initial: {
    color: Colors.surface,
    fontWeight: 'bold',
  },
});
