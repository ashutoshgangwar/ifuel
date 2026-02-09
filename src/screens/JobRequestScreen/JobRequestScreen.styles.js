import { StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { spacing, typography } from '../../constants';
import colors from '../../constants/colors';

const SCALE_FACTOR = 0.35;
const ms = (value) => moderateScale(value, SCALE_FACTOR);

const styles = StyleSheet.create({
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
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(spacing.md),
  },
  cardTitle: {
    fontSize: ms(typography.h3),
    fontWeight: '700',
    color: colors.primary,
  },
  cardSubtitle: {
    marginTop: verticalScale(2),
    fontSize: ms(typography.caption),
    color: colors.muted,
  },
  badge: {
    paddingHorizontal: ms(spacing.sm),
    paddingVertical: verticalScale(4),
    borderRadius: ms(999),
    backgroundColor: colors.primary,
  },
  badgeText: {
    fontSize: ms(typography.caption),
    fontWeight: '700',
    color: colors.white,
    letterSpacing: 0.6,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: verticalScale(spacing.xs),
    paddingBottom: verticalScale(spacing.xs),
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  detailRowLast: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    flex: 1,
    fontSize: ms(typography.caption),
    color: colors.muted,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    textAlign: 'left',
  },
  value: {
    flex: 1,
    fontSize: ms(typography.body),
    fontWeight: '700',
    color: colors.text,
    textAlign: 'right',
  },
  total: {
    fontSize: ms(typography.h3),
    fontWeight: '700',
    color: colors.text,
  },
  primaryButton: {
    marginTop: verticalScale(spacing.sm),
    marginBottom: verticalScale(spacing.sm),
  },
  secondaryButton: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  secondaryText: {
    color: colors.text,
  },
});

export default styles;
