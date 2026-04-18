import React from 'react';
import {
  Pressable,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  ActivityIndicator,
} from 'react-native';
import { Colors, Spacing, FontSizes, BorderRadius } from '@/constants/colors';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  style,
  fullWidth = false,
  icon,
}) => {
  const getBackgroundColor = () => {
    if (disabled) return Colors.border;
    if (variant === 'primary') return Colors.primary;
    if (variant === 'secondary') return Colors.secondary;
    if (variant === 'outline' || variant === 'text') return 'transparent';
    return Colors.primary;
  };

  const getTextColor = () => {
    if (variant === 'outline' || variant === 'text') {
      return disabled ? Colors.textLight : Colors.primary;
    }
    return Colors.surface;
  };

  const getBorderColor = () => {
    if (variant === 'outline') {
      return disabled ? Colors.border : Colors.primary;
    }
    return 'transparent';
  };

  const getHeight = () => {
    if (size === 'small') return 36;
    if (size === 'large') return 52;
    return 44;
  };

  const getFontSize = () => {
    if (size === 'small') return FontSizes.bodyMedium;
    if (size === 'large') return FontSizes.headingSmall;
    return FontSizes.bodyLarge;
  };

  const getPadding = () => {
    if (size === 'small') return Spacing.sm + Spacing.xs;
    if (size === 'large') return Spacing.md + Spacing.sm;
    return Spacing.md;
  };

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.button,
        {
          backgroundColor: getBackgroundColor(),
          borderColor: getBorderColor(),
          height: getHeight(),
          paddingHorizontal: getPadding(),
          width: fullWidth ? '100%' : 'auto',
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={getTextColor()} />
      ) : (
        <>
          {icon}
          <Text
            style={[
              styles.text,
              {
                color: getTextColor(),
                fontSize: getFontSize(),
              },
            ]}
          >
            {title}
          </Text>
        </>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  text: {
    fontWeight: '600',
  },
});
