import {StyleSheet} from 'react-native';
import {scale, verticalScale, moderateScale} from 'react-native-size-matters';
import {spacing, typography} from '../../constants';

const SCALE_FACTOR = 0.35;
const ms = value => moderateScale(value, SCALE_FACTOR);

const getStyles = colors =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.primary,
    },
    content: {
      padding: ms(spacing.lg),
      paddingBottom: ms(spacing.xxl),
    },

    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: ms(spacing.lg),
    },
    profileButton: {
      width: scale(50),
      height: scale(50),
      borderRadius: ms(30),
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
    },
    profileInitials: {
      fontSize: ms(typography.h3),
      fontWeight: '700',
      color: colors.primary,
    },
    headerRight: {
      alignItems: 'flex-end',
    },
    shiftTitle: {
      fontSize: ms(typography.h1),
      fontWeight: '700',
      color: colors.white,
    },
    shiftSubtitle: {
      fontSize: ms(typography.caption),
      color: colors.white,
      marginTop: verticalScale(spacing.xs),
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },

    heroCard: {
      borderRadius: ms(20),
      padding: ms(spacing.lg),
      flexDirection: 'row',
      alignItems: 'flex-start',
      marginBottom: ms(spacing.lg),
      gap: ms(spacing.md),
      backgroundColor: colors.card,
    },
    heroTextBlock: {
      flex: 1,
      paddingRight: ms(spacing.sm),
    },
    heroTitle: {
      fontSize: ms(typography.h2),
      fontWeight: '700',
      lineHeight: ms(30),
      color: colors.text,
    },
    heroSubtitle: {
      marginTop: verticalScale(spacing.sm),
      marginBottom: verticalScale(spacing.md),
      fontSize: ms(typography.body),
      lineHeight: ms(22),
      color: colors.muted,
    },
    heroButton: {
      alignSelf: 'stretch',
      marginTop: verticalScale(spacing.sm),
      minWidth: scale(140),
    },
    heroAccent: {
      width: scale(64),
      height: scale(64),
      borderRadius: ms(16),
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'center',
      backgroundColor: colors.primary,
    },
    heroAccentText: {
      fontSize: ms(28),
    },

    sectionTitle: {
      fontSize: ms(typography.h3),
      fontWeight: '600',
      marginBottom: verticalScale(spacing.sm),
      color: colors.white,
    },

    quickActions: {
      marginBottom: verticalScale(spacing.lg),
    },
    actionRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    actionCard: {
      width: '30%',
      paddingVertical: verticalScale(spacing.md),
      paddingHorizontal: ms(spacing.xs),
      borderRadius: ms(16),
      alignItems: 'center',
      backgroundColor: colors.surface,
    },
    actionEmoji: {
      fontSize: ms(20),
      marginBottom: verticalScale(spacing.xs),
    },
    actionLabel: {
      fontSize: ms(typography.caption),
      fontWeight: '600',
      color: colors.text,
    },

    statsRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: verticalScale(spacing.lg),
    },
    statCard: {
      width: '30%',
      borderRadius: ms(16),
      paddingVertical: verticalScale(spacing.md),
      alignItems: 'center',
      backgroundColor: colors.surface,
    },
    statValue: {
      fontSize: ms(typography.h3),
      fontWeight: '700',
      color: colors.text,
    },
    statLabel: {
      marginTop: verticalScale(spacing.xs),
      fontSize: ms(typography.caption),
      color: colors.muted,
    },

    section: {
      marginBottom: verticalScale(spacing.lg),
    },
    orderCard: {
      borderRadius: ms(16),
      padding: ms(spacing.md),
      marginBottom: verticalScale(spacing.sm),
      backgroundColor: colors.surface,
    },
    orderTitle: {
      fontSize: ms(typography.body),
      fontWeight: '600',
      color: colors.text,
    },
    orderSubtitle: {
      marginTop: verticalScale(spacing.xs),
      fontSize: ms(typography.caption),
      color: colors.muted,
    },

    banner: {
      borderRadius: ms(18),
      padding: ms(spacing.lg),
      backgroundColor: colors.primaryDark,
    },
    bannerTitle: {
      fontSize: ms(typography.h3),
      fontWeight: '700',
      color: colors.white,
    },
    bannerSubtitle: {
      marginTop: verticalScale(spacing.xs),
      color: colors.white,
      fontSize: ms(typography.body),
    },
    bottomTagline: {
      marginTop: verticalScale(spacing.xl),
      alignItems: 'flex-start',
      justifyContent: 'flex-start',
      gap: verticalScale(spacing.sm),
      paddingBottom: verticalScale(spacing.sm),
    },
    taglineBadge: {
      backgroundColor: colors.white,
      paddingHorizontal: ms(spacing.md),
      paddingVertical: verticalScale(8),
      borderRadius: ms(999),
      opacity: 0.9,
    },
    logo: {
      width: scale(160),
      height: verticalScale(60),
      alignSelf: 'flex-start',
      marginBottom: verticalScale(spacing.md),
    },
    taglineBadgeText: {
      fontSize: ms(typography.body),
      fontWeight: '700',
      color: colors.primary,
      letterSpacing: 0.8,
    },
    taglineTitle: {
      fontSize: ms(typography.h2),
      fontWeight: '800',
      color: colors.white,
      textAlign: 'left',
    }
  });

export default getStyles;
