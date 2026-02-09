import { StyleSheet } from 'react-native';
import { verticalScale, moderateScale } from 'react-native-size-matters';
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
    card: {
      backgroundColor: colors.surface,
      borderRadius: ms(18),
      padding: ms(spacing.lg),
      marginBottom: verticalScale(spacing.lg),
      alignItems: 'center',
    },
    title: {
      fontSize: ms(typography.h1),
      fontWeight: '700',
      color: colors.text,
      marginBottom: verticalScale(spacing.xs),
      textAlign: 'center',
    },
    subtitle: {
      fontSize: ms(typography.body),
      color: colors.muted,
      textAlign: 'center',
      marginBottom: verticalScale(spacing.md),
    },
    summary: {
      width: '100%',
      gap: verticalScale(spacing.xs),
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    label: {
      fontSize: ms(typography.caption),
      color: colors.muted,
    },
    value: {
      fontSize: ms(typography.body),
      fontWeight: '600',
      color: colors.text,
    },
    primaryButton: {
      marginTop: verticalScale(spacing.sm),
    },
  });

export default getStyles;
