import { StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { spacing, typography } from '../../constants';

const SCALE_FACTOR = 0.35;
const ms = (value) => moderateScale(value, SCALE_FACTOR);

const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      padding: ms(spacing.lg),
      paddingBottom: ms(spacing.xxl),
    },
    header: {
      fontSize: ms(typography.h1),
      fontWeight: '700',
      color: colors.text,
      marginBottom: verticalScale(spacing.xs),
    },
    subheader: {
      fontSize: ms(typography.body),
      color: colors.muted,
      marginBottom: verticalScale(spacing.lg),
    },
    card: {
      backgroundColor: colors.surface,
      borderRadius: ms(16),
      padding: ms(spacing.lg),
      marginBottom: verticalScale(spacing.md),
    },
    cardTitle: {
      fontSize: ms(typography.h3),
      fontWeight: '700',
      color: colors.text,
      marginBottom: verticalScale(spacing.sm),
    },
    location: {
      fontSize: ms(typography.h2),
      fontWeight: '700',
      color: colors.text,
      marginBottom: verticalScale(spacing.sm),
    },
    meta: {
      fontSize: ms(typography.body),
      color: colors.muted,
      marginBottom: verticalScale(spacing.xs),
    },
    bullet: {
      fontSize: ms(typography.body),
      color: colors.text,
      marginBottom: verticalScale(spacing.xs),
    },
    primaryButton: {
      marginTop: verticalScale(spacing.sm),
    },
  });

export default getStyles;
