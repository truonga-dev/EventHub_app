import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, StyleProp } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { Spacing, BorderRadius } from '../../constants/Spacing';
import { FontFamily, FontSize } from '../../constants/Typography';

interface AppButtonProps {
  title: string;
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
  type?: 'primary' | 'secondary' | 'outline' | 'ghost';
  rightIcon?: keyof typeof Ionicons.glyphMap | React.ReactNode;
  leftIcon?: keyof typeof Ionicons.glyphMap | React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

export default function AppButton({
  title,
  onPress,
  style,
  textStyle,
  disabled = false,
  type = 'primary',
  rightIcon,
  leftIcon,
  size = 'md',
}: AppButtonProps) {
  
  const getContainerStyle = () => {
    const styles_arr: any[] = [styles.container];
    
    // Size
    if (size === 'sm') styles_arr.push({ paddingVertical: 10, paddingHorizontal: 16 });
    else if (size === 'lg') styles_arr.push({ paddingVertical: 16, paddingHorizontal: 24 });
    else styles_arr.push({ paddingVertical: 14, paddingHorizontal: 20 }); // md

    // Type
    if (type === 'primary') styles_arr.push({ backgroundColor: Colors.primary });
    else if (type === 'secondary') styles_arr.push({ backgroundColor: Colors.backgroundSecondary });
    else if (type === 'outline') styles_arr.push({ backgroundColor: 'transparent', borderWidth: 1, borderColor: Colors.border });
    else if (type === 'ghost') styles_arr.push({ backgroundColor: 'transparent', elevation: 0, shadowOpacity: 0 });

    if (disabled) styles_arr.push({ opacity: 0.6 });
    
    return styles_arr;
  };

  const getTextStyle = () => {
    const styles_arr: any[] = [styles.text];
    
    if (size === 'sm') styles_arr.push({ fontSize: FontSize.sm });
    else if (size === 'lg') styles_arr.push({ fontSize: FontSize.lg });
    
    if (type === 'primary') styles_arr.push({ color: Colors.white });
    else if (type === 'secondary') styles_arr.push({ color: Colors.primary });
    else if (type === 'outline') styles_arr.push({ color: Colors.textPrimary });
    else if (type === 'ghost') styles_arr.push({ color: Colors.textPrimary });

    return styles_arr;
  };

  const iconColor = getTextStyle()[getTextStyle().length - 1].color;

  return (
    <TouchableOpacity
      style={[getContainerStyle(), style]}
      onPress={onPress}
      disabled={disabled}
      activeOpacity={0.8}
    >
      {leftIcon && (React.isValidElement(leftIcon) ? leftIcon : <Ionicons name={leftIcon as any} size={20} color={iconColor} style={{ marginRight: 8 }} />)}
      <Text style={[getTextStyle(), textStyle]}>{title}</Text>
      {rightIcon && (React.isValidElement(rightIcon) ? rightIcon : <Ionicons name={rightIcon as any} size={20} color={iconColor} style={{ marginLeft: 8 }} />)}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BorderRadius.xl,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  text: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.md,
    textTransform: 'uppercase',
  }
});
