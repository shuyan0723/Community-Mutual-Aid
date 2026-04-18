import React from 'react';
import { View, Text, StyleSheet, Image, Pressable } from 'react-native';
import { Avatar } from '@/components/common/Avatar';
import { Card } from '@/components/common/Card';
import { PriceTag } from '@/components/common/Tag';
import { Colors, FontSizes, Spacing, BorderRadius } from '@/constants/colors';
import { MarketItem } from '@/types/market';

interface ItemCardProps {
  item: MarketItem;
  onPress: () => void;
}

export function ItemCard({ item, onPress }: ItemCardProps) {
  const typeLabels = {
    sale: '出售',
    free: '免费送',
    rent: '租赁',
  };

  const conditionLabels = {
    new: '全新',
    like_new: '九成新',
    good: '八成新',
    fair: '七成新',
  };

  return (
    <Card onPress={onPress} style={styles.card}>
      <Image source={{ uri: item.images[0] }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.typeBadge}>
            <Text style={styles.typeText}>{typeLabels[item.type]}</Text>
          </View>
          <View style={styles.conditionBadge}>
            <Text style={styles.conditionText}>{conditionLabels[item.condition]}</Text>
          </View>
        </View>

        <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={1}>{item.description}</Text>

        <View style={styles.footer}>
          <PriceTag price={item.price} type={item.type} />
          <Text style={styles.distance}>{item.location.display}</Text>
        </View>
      </View>

      <View style={styles.seller}>
        <Avatar uri={item.user.avatar} size={24} />
        <Text style={styles.sellerName}>{item.user.name}</Text>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: Colors.background,
  },
  content: {
    padding: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  typeBadge: {
    backgroundColor: Colors.primary + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  typeText: {
    fontSize: FontSizes.bodySmall,
    color: Colors.primary,
    fontWeight: '600',
  },
  conditionBadge: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: BorderRadius.sm,
  },
  conditionText: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
  },
  title: {
    fontSize: FontSizes.bodyLarge,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.xs,
  },
  description: {
    fontSize: FontSizes.bodyMedium,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  distance: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textLight,
  },
  seller: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    gap: Spacing.sm,
  },
  sellerName: {
    fontSize: FontSizes.bodySmall,
    color: Colors.textSecondary,
  },
});
