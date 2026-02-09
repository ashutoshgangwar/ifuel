import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { spacing, typography, useTheme } from '../constants';

const PrimaryButton = ({ title, onPress, style, textStyle }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  return (
    <TouchableOpacity style={[styles.button, style]} onPress={onPress}>
      <Text style={[styles.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const getStyles = (colors) =>
  StyleSheet.create({
    button: {
      backgroundColor: colors.primary,
      paddingVertical: spacing.md,
      borderRadius: 12,
      alignItems: 'center',
    },
    text: {
      color: colors.white,
      fontSize: typography.body,
      fontWeight: '600',
    },
  });

export default PrimaryButton;
