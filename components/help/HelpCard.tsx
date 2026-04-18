import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Avatar } from '@/components/common/Avatar';
import { Card } from '@/components/common/Card';
import { PriceTag } from '@/components/common/Tag';
import { Colors, FontSizes, Spacing, BorderRadius } from '@/constants/colors';
import { HelpRequest } from '@/types/help';

interface HelpCardProps {
  item: HelpRequest;
  onPress: () => void;
}

export function HelpCard({ item, onPress }: HelpCardProps) {
  const categoryInfo = {
    pet_care: { name: '宠物代喂', icon: '🐕', color: '#FF6B6B' },
    package: { name: '代收快递', icon: '📦', color: '#4ECDC4' },
    tool_borrow: { name: '借工具', icon: '🔧', color: '#95E1D3' },
    carpool: { name: '拼车', icon: '🚗', color: '#FFD93D' },
    childcare: { name: '看护孩子', icon: '👶', color: '#FF8A5C' },
    shopping: { name: '帮买药', icon: '💊', color: '#6BCB77' },
    moving: { name: '搬家', icon: '📦', color: '#636E72' },
    other: { name: '其他', icon: '📋', color: '#B2BEC3' },
  };

  const category = categoryInfo[item.category] || categoryInfo.other;
  const isUrgent = item.urgency === 'urgent';

  return (
    <Card onPress={onPress} padding={Spacing.sm} style={isUrgent && styles.urgentCard}>
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Avatar uri={item.user.avatar} size={32} />
          <View style={styles.userText}>
            <Text style={styles.userName} numberOfLines={1}>{item.user.name}</Text>
            <View style={styles.meta}>
              <Text style={styles.distance}>{item.location.display}</Text>
              <Text style={styles.time}> • {item.createdAt}</Text>
            </View>
          </View>
        </View>
        {isUrgent && <View style={styles.urgentBadge}><Text style={styles.urgentText}>紧急</Text></View>}
      </View>

      <View style={styles.content}>
        <Text style={styles.category}>{category.icon} {category.name}</Text>
        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={2}>{item.description}</Text>
      </View>

      <View style={styles.footer}>
        <PriceTag price={item.price} />
        <View style={styles.response}>
          <Text style={styles.responseCount}>{item.responseCount}</Text>
          <Text style={styles.responseLabel}>人响应</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  urgentCard: {
    borderWidth: 1,
    borderColor: Colors.danger,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xs,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  userText: {
    marginLeft: Spacing.xs,
    flex: 1,
  },
  userName: {
    fontSize: FontSizes.bodySmall,
    fontWeight: '600',
    color: Colors.text,
  },
  meta: {
    flexDirection: 'row',
    marginTop: 2,
  },
  distance: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
  time: {
    fontSize: 10,
    color: Colors.textLight,
  },
  urgentBadge: {
    backgroundColor: Colors.danger,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  urgentText: {
    fontSize: 10,
    color: Colors.surface,
    fontWeight: '600',
  },
  content: {
    marginBottom: Spacing.xs,
  },
  category: {
    fontSize: 11,
    color: Colors.primary,
    marginBottom: 2,
  },
  title: {
    fontSize: FontSizes.bodyMedium,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 2,
    lineHeight: 18,
  },
  description: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
    lineHeight: 16,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  response: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  responseCount: {
    fontSize: FontSizes.bodySmall,
    fontWeight: '600',
    color: Colors.primary,
    marginRight: 2,
  },
  responseLabel: {
    fontSize: 10,
    color: Colors.textSecondary,
  },
});
