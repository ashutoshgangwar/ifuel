import React from 'react';
import { TextInput, StyleSheet, View, Text } from 'react-native';
import { spacing, typography, useTheme } from '../constants';

const AppInput = ({ label, style, ...props }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  return (
    <View style={styles.wrapper}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        placeholderTextColor={colors.muted}
        style={[styles.input, style]}
        {...props}
      />
    </View>
  );
};

const getStyles = (colors) =>
  StyleSheet.create({
    wrapper: {
      marginBottom: spacing.md,
    },
    label: {
      marginBottom: spacing.xs,
      color: colors.text,
      fontSize: typography.caption,
    },
    input: {
      height: 48,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 12,
      paddingHorizontal: spacing.md,
      fontSize: typography.body,
      color: colors.text,
      backgroundColor: colors.surface,
    },
  });

export default AppInput;
