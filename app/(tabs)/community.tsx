import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
} from 'react-native';
import { Colors, FontSizes, Spacing, BorderRadius } from '@/constants/colors';
import { PostCard } from '@/components/community/PostCard';
import { mockCommunityPosts } from '@/constants/data';
import { CommunityPost } from '@/types/community';

type PostType = 'all' | 'announcement' | 'lost_found' | 'event' | 'thank' | 'general';

export default function CommunityScreen() {
  const [selectedType, setSelectedType] = useState<PostType>('all');
  const [selectedCommunity, setSelectedCommunity] = useState('幸福小区');

  const filteredPosts = selectedType === 'all'
    ? mockCommunityPosts
    : mockCommunityPosts.filter(post => post.type === selectedType);

  const handlePostPress = (post: CommunityPost) => {
    console.log('Pressed post:', post.id);
    // TODO: 导航到详情页
  };

  const postTypes = [
    { key: 'all' as PostType, label: '全部', icon: '📋' },
    { key: 'announcement' as PostType, label: '公告', icon: '📢' },
    { key: 'lost_found' as PostType, label: '失物', icon: '🔍' },
    { key: 'event' as PostType, label: '活动', icon: '🎉' },
    { key: 'thank' as PostType, label: '感谢', icon: '🙏' },
  ];

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.communitySelector}>
          <Text style={styles.communityIcon}>🏢</Text>
          <Text style={styles.communityName}>{selectedCommunity}</Text>
        </View>
      </View>

      <View style={styles.typeFilters}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.typeFiltersContent}
        >
          {postTypes.map(type => (
            <Pressable
              key={type.key}
              style={[
                styles.typeFilter,
                selectedType === type.key && styles.typeFilterActive,
              ]}
              onPress={() => setSelectedType(type.key)}
            >
              <Text style={[
                styles.typeFilterText,
                selectedType === type.key && styles.typeFilterTextActive,
              ]}>
                {type.icon} {type.label}
              </Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.content}>
        {filteredPosts.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyIcon}>📭</Text>
            <Text style={styles.emptyTitle}>暂无动态</Text>
            <Text style={styles.emptyDesc}>换个类型试试</Text>
          </View>
        ) : (
          filteredPosts.map(post => (
            <PostCard
              key={post.id}
              post={post}
              onPress={() => handlePostPress(post)}
            />
          ))
        )}
      </View>

      <Pressable style={styles.fab}>
        <Text style={styles.fabIcon}>+</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    position: 'sticky',
    top: 0,
    zIndex: 10,
  },
  communitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  communityIcon: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  communityName: {
    fontSize: FontSizes.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
  },
  communityChange: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.primary,
  },
  typeFilters: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  typeFiltersContent: {
    paddingRight: Spacing.sm,
  },
  typeFilter: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.background,
    marginRight: Spacing.sm,
  },
  typeFilterActive: {
    backgroundColor: Colors.primary + '15',
    borderWidth: 1,
    borderColor: Colors.primary,
  },
  typeFilterText: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  typeFilterTextActive: {
    color: Colors.primary,
    fontWeight: '600',
  },
  content: {
    padding: Spacing.md,
  },
  empty: {
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: Spacing.md,
  },
  emptyTitle: {
    fontSize: FontSizes.bodyLarge,
    color: Colors.text,
    fontWeight: '600',
    marginBottom: Spacing.xs,
  },
  emptyDesc: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
  },
  fab: {
    position: 'absolute',
    right: Spacing.md,
    bottom: Spacing.xl + 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 8,
  },
  fabIcon: {
    fontSize: 32,
    color: Colors.surface,
    fontWeight: '300',
  },
});
