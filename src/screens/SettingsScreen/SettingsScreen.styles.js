import { StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { spacing, typography } from '../../constants';

const SCALE_FACTOR = 0.35;
const ms = (value) => moderateScale(value, SCALE_FACTOR);

const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    content: {
      padding: ms(spacing.md),
      paddingBottom: ms(spacing.xl),
    },
    title: {
      fontSize: ms(typography.h1),
      fontWeight: '700',
      color: colors.white,
      marginBottom: verticalScale(spacing.md),
      letterSpacing: 0.3,
    },
    subtitle: {
      marginTop: verticalScale(spacing.xs),
      marginBottom: verticalScale(spacing.md),
      fontSize: ms(typography.body),
      color: colors.white,
      lineHeight: ms(20),
    },
    headerInfo: {
      marginBottom: verticalScale(spacing.md),
    },
    headerName: {
      fontSize: ms(typography.h2),
      fontWeight: '700',
      color: colors.white,
    },
    headerMeta: {
      marginTop: verticalScale(spacing.xs),
      fontSize: ms(typography.body),
      color: colors.white,
      lineHeight: ms(20),
    },
    sectionCard: {
      backgroundColor: colors.surface,
      borderRadius: ms(16),
      padding: ms(spacing.md),
      marginBottom: verticalScale(spacing.md),
    },
    sectionTitle: {
      fontSize: ms(typography.h3),
      fontWeight: '700',
      color: colors.text,
      marginBottom: verticalScale(spacing.sm),
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: verticalScale(spacing.sm),
      paddingVertical: verticalScale(spacing.xs),
    },
    rowLabel: {
      fontSize: ms(typography.body),
      color: colors.muted,
      letterSpacing: 0.2,
    },
    rowValue: {
      fontSize: ms(typography.body),
      color: colors.text,
      fontWeight: '600',
      letterSpacing: 0.2,
    },
    divider: {
      height: 1,
      backgroundColor: colors.border,
      marginBottom: verticalScale(spacing.xs),
    },
    choiceRow: {
      flexDirection: 'row',
      gap: ms(spacing.xs),
    },
    choiceChip: {
      paddingHorizontal: ms(spacing.xs),
      paddingVertical: verticalScale(spacing.xs),
      borderRadius: ms(999),
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
    },
    choiceText: {
      fontSize: ms(typography.caption),
      color: colors.text,
      fontWeight: '600',
      letterSpacing: 0.2,
    },
    linkRow: {
      marginTop: verticalScale(spacing.xs),
      paddingVertical: verticalScale(spacing.xs),
    },
    linkText: {
      color: colors.primary,
      fontSize: ms(typography.body),
      fontWeight: '600',
    },
    dangerRow: {
      marginTop: verticalScale(spacing.sm),
      paddingVertical: verticalScale(spacing.xs),
    },
    dangerText: {
      color: colors.danger,
      fontSize: ms(typography.body),
      fontWeight: '700',
      letterSpacing: 0.2,
    },
  });

export default getStyles;
