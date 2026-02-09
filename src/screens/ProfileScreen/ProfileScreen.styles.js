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
		headerCard: {
			backgroundColor: colors.surface,
			borderRadius: ms(20),
			padding: ms(spacing.lg),
			flexDirection: 'row',
			alignItems: 'center',
			marginBottom: verticalScale(spacing.lg),
			gap: ms(spacing.md),
		},
		avatarWrapper: {
			width: scale(72),
			height: scale(72),
			borderRadius: ms(36),
			backgroundColor: colors.primary,
			alignItems: 'center',
			justifyContent: 'center',
		},
		avatarText: {
			color: colors.white,
			fontSize: ms(typography.h2),
			fontWeight: '700',
		},
		headerInfo: {
			flex: 1,
		},
		name: {
			fontSize: ms(typography.h2),
			fontWeight: '700',
			color: colors.text,
		},
		role: {
			marginTop: verticalScale(spacing.xs),
			color: colors.muted,
			fontSize: ms(typography.body),
		},
		meta: {
			marginTop: verticalScale(spacing.xs),
			color: colors.muted,
			fontSize: ms(typography.caption),
		},
		editButton: {
			paddingHorizontal: ms(spacing.md),
			paddingVertical: verticalScale(spacing.sm),
			borderRadius: 999,
			backgroundColor: colors.primary,
		},
		editButtonText: {
			color: colors.white,
			fontWeight: '700',
			fontSize: ms(typography.caption),
		},
		statsRow: {
			flexDirection: 'row',
			justifyContent: 'space-between',
			marginBottom: verticalScale(spacing.lg),
		},
		statCard: {
			width: '30%',
			backgroundColor: colors.surface,
			borderRadius: ms(16),
			paddingVertical: verticalScale(spacing.md),
			alignItems: 'center',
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
		rowItem: {
			flexDirection: 'row',
			justifyContent: 'space-between',
			marginBottom: verticalScale(spacing.sm),
		},
		rowLabel: {
			fontSize: ms(typography.body),
			color: colors.muted,
		},
		rowValue: {
			fontSize: ms(typography.body),
			color: colors.text,
			fontWeight: '600',
		},
	});

export default getStyles;
