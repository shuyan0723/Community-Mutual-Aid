import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/colors';

interface TagProps {
  text: string;
  color?: string;
  backgroundColor?: string;
  size?: 'small' | 'medium';
}

export const Tag: React.FC<TagProps> = ({
  text,
  color,
  backgroundColor,
  size = 'small',
}) => {
  return (
    <View
      style={[
        styles.tag,
        {
          backgroundColor: backgroundColor || Colors.background,
          paddingHorizontal: size === 'small' ? Spacing.sm : Spacing.md,
          paddingVertical: size === 'small' ? Spacing.xs : Spacing.sm,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: color || Colors.textSecondary,
            fontSize: size === 'small' ? FontSizes.bodySmall : FontSizes.bodyMedium,
          },
        ]}
      >
        {text}
      </Text>
    </View>
  );
};

export const PriceTag: React.FC<{
  price: number | null;
  type?: 'sale' | 'free' | 'rent';
}> = ({ price, type = 'sale' }) => {
  if (price === null) {
    return <Tag text="免费" color={Colors.free} backgroundColor="#E8F5E9" />;
  }

  if (type === 'rent') {
    return <Tag text={`¥${price}/天`} color={Colors.paid} backgroundColor="#FFF3E0" />;
  }

  return <Tag text={`¥${price}`} color={Colors.paid} backgroundColor="#FFF3E0" />;
};

const styles = StyleSheet.create({
  tag: {
    borderRadius: BorderRadius.sm,
    alignSelf: 'flex-start',
  },
  text: {
    fontWeight: '500',
  },
});
