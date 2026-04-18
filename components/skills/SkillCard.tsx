import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Avatar } from '@/components/common/Avatar';
import { Card } from '@/components/common/Card';
import { Colors, FontSizes, Spacing, BorderRadius } from '@/constants/colors';
import { Skill } from '@/types/skills';

interface SkillCardProps {
  skill: Skill;
  onPress: () => void;
}

export function SkillCard({ skill, onPress }: SkillCardProps) {
  const categoryInfo: Record<string, { name: string; icon: string }> = {
    music: { name: '乐器', icon: '🎹' },
    computer: { name: '电脑', icon: '💻' },
    sports: { name: '运动', icon: '🏀' },
    art: { name: '绘画', icon: '🎨' },
    cooking: { name: '烹饪', icon: '🍳' },
    craft: { name: '手工', icon: '🧵' },
    tutoring: { name: '辅导', icon: '📚' },
    repair: { name: '修缮', icon: '🔧' },
    gardening: { name: '园艺', icon: '🌱' },
  };

  const category = categoryInfo[skill.category] || { name: '其他', icon: '📋' };

  return (
    <Card onPress={onPress} padding={Spacing.md}>
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <Avatar uri={skill.user.avatar} size={44} />
          <View style={styles.userText}>
            <View style={styles.nameRow}>
              <Text style={styles.userName}>{skill.user.name}</Text>
              {skill.isVerified && <Text style={styles.verified}>✓</Text>}
            </View>
            <Text style={styles.category}>{category.icon} {category.name}</Text>
          </View>
        </View>
        <View style={styles.rating}>
          <Text style={styles.ratingValue}>{skill.rating}</Text>
          <Text style={styles.ratingText}>⭐</Text>
          <Text style={styles.ratingCount}>({skill.reviewCount})</Text>
        </View>
      </View>

      <Text style={styles.name}>{skill.name}</Text>
      <Text style={styles.description} numberOfLines={2}>{skill.description}</Text>

      <View style={styles.footer}>
        <View style={styles.priceBox}>
          {skill.price === null ? (
            <Text style={styles.priceFree}>仅交换</Text>
          ) : (
            <>
              <Text style={styles.price}>¥{skill.price}</Text>
              <Text style={styles.priceUnit}>/{skill.priceUnit === 'hour' ? '小时' : '次'}</Text>
            </>
          )}
        </View>
        <Text style={styles.distance}>{skill.location.display}</Text>
      </View>

      {skill.available && (
        <View style={styles.availableBadge}>
          <Text style={styles.availableText}>可预约</Text>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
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
  },
  userName: {
    fontSize: FontSizes.bodyMedium,
    fontWeight: '600',
    color: Colors.text,
  },
  verified: {
    marginLeft: 4,
    fontSize: FontSizes.bodySmall,
    color: Colors.verified,
    fontWeight: 'bold',
  },
  category: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingValue: {
    fontSize: FontSizes.bodyMedium,
    fontWeight: 'bold',
    color: Colors.text,
  },
  ratingText: {
    fontSize: FontSizes.bodySmall,
    marginLeft: 2,
  },
  ratingCount: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textLight,
  },
  name: {
    fontSize: FontSizes.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
    lineHeight: 20,
    marginBottom: Spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceBox: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  price: {
    fontSize: FontSizes.price,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  priceUnit: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
  },
  priceFree: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.success,
    fontWeight: '600',
  },
  distance: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textLight,
  },
  availableBadge: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: Colors.success + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  availableText: {
    fontSize: FontSizes.bodySmall,
    color: Colors.success,
    fontWeight: '600',
  },
});
