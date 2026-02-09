import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { spacing, typography, useTheme } from '../constants';

const SectionCard = ({ title, children }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  return (
    <View style={styles.card}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {children}
    </View>
  );
};

const getStyles = (colors) =>
  StyleSheet.create({
    card: {
      backgroundColor: colors.surface,
      borderRadius: 16,
      padding: spacing.lg,
      shadowColor: '#000',
      shadowOpacity: 0.08,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 4 },
      elevation: 2,
    },
    title: {
      fontSize: typography.h3,
      fontWeight: '700',
      color: colors.text,
      marginBottom: spacing.md,
    },
  });

export default SectionCard;
