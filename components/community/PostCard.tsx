import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Avatar } from '@/components/common/Avatar';
import { Card } from '@/components/common/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '@/constants/colors';
import { CommunityPost } from '@/types/community';

interface PostCardProps {
  post: CommunityPost;
  onPress: () => void;
}

export function PostCard({ post, onPress }: PostCardProps) {
  const typeInfo: Record<string, { name: string; icon: string; color: string }> = {
    announcement: { name: '公告', icon: '📢', color: Colors.primary },
    lost_found: { name: '失物招领', icon: '🔍', color: Colors.warning },
    event: { name: '活动', icon: '🎉', color: Colors.secondary },
    thank: { name: '感谢', icon: '🙏', color: Colors.danger },
    general: { name: '动态', icon: '📝', color: Colors.textSecondary },
  };

  const type = typeInfo[post.type] || typeInfo.general;

  return (
    <Card onPress={onPress} padding={Spacing.md} style={post.user.role === 'admin' && styles.adminCard}>
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Avatar uri={post.user.avatar} size={40} name={post.user.name} />
          <View style={styles.userText}>
            <View style={styles.nameRow}>
              <Text style={[
                styles.userName,
                post.user.role === 'admin' && styles.adminName
              ]}>
                {post.user.name}
              </Text>
              <View style={[styles.typeBadge, { backgroundColor: type.color + '20' }]}>
                <Text style={[styles.typeText, { color: type.color }]}>
                  {type.icon} {type.name}
                </Text>
              </View>
            </View>
            <Text style={styles.time}>{post.createdAt}</Text>
          </View>
        </View>
      </View>

      {post.title && (
        <Text style={styles.title}>{post.title}</Text>
      )}

      <Text style={styles.content} numberOfLines={3}>
        {post.content}
      </Text>

      {post.images && post.images.length > 0 && (
        <View style={styles.images}>
          {post.images.slice(0, 3).map((img, index) => (
            <Image
              key={index}
              source={{ uri: img }}
              style={[
                styles.image,
                post.images.length === 1 && styles.imageSingle,
              ]}
            />
          ))}
          {post.images.length > 3 && (
            <View style={[styles.image, styles.moreImages]}>
              <Text style={styles.moreText}>+{post.images.length - 3}</Text>
            </View>
          )}
        </View>
      )}

      {post.eventInfo && (
        <View style={styles.eventInfo}>
          <Text style={styles.eventLabel}>📅 {post.eventInfo.date}</Text>
          <Text style={styles.eventDetail}>🕒 {post.eventInfo.time}</Text>
          <Text style={styles.eventDetail}>📍 {post.eventInfo.location}</Text>
          {post.eventInfo.maxParticipants && (
            <Text style={styles.eventDetail}>
              👥 已报名 {post.eventInfo.currentParticipants}/{post.eventInfo.maxParticipants}
            </Text>
          )}
        </View>
      )}

      <View style={styles.footer}>
        <View style={styles.stat}>
          <Text style={styles.statIcon}>❤️</Text>
          <Text style={styles.statCount}>{post.likeCount}</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statIcon}>💬</Text>
          <Text style={styles.statCount}>{post.commentCount}</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  adminCard: {
    borderLeftWidth: 3,
    borderLeftColor: Colors.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.sm,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  userText: {
    marginLeft: Spacing.sm,
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  userName: {
    fontSize: FontSizes.bodyMedium,
    fontWeight: '600',
    color: Colors.text,
    marginRight: Spacing.sm,
  },
  adminName: {
    color: Colors.primary,
  },
  typeBadge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  typeText: {
    fontSize: FontSizes.bodySmall,
    fontWeight: '600',
  },
  time: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textLight,
  },
  title: {
    fontSize: FontSizes.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  content: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
    lineHeight: 22,
    marginBottom: Spacing.sm,
  },
  images: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
    flexWrap: 'wrap',
  },
  image: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.sm,
    backgroundColor: Colors.background,
  },
  imageSingle: {
    width: '100%',
    height: 200,
  },
  moreImages: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.overlay,
  },
  moreText: {
    fontSize: FontSizes.headingMedium,
    fontWeight: 'bold',
    color: Colors.surface,
  },
  eventInfo: {
    backgroundColor: Colors.secondary + '10',
    padding: Spacing.sm,
    borderRadius: BorderRadius.sm,
    marginBottom: Spacing.sm,
  },
  eventLabel: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  eventDetail: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  footer: {
    flexDirection: 'row',
    gap: Spacing.lg,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.divider,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  statIcon: {
    fontSize: 16,
  },
  statCount: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
  },
});
