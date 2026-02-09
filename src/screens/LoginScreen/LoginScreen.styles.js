import { StyleSheet } from 'react-native';
import { scale, verticalScale, moderateScale } from 'react-native-size-matters';
import { spacing, typography } from '../../constants';
import colors from '../../constants/colors';

const SCALE_FACTOR = 0.35;
const ms = (value) => moderateScale(value, SCALE_FACTOR);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
 screen: {
    flex: 1,
    padding: ms(spacing.lg),
    justifyContent: 'center',
  },
  logo: {
    width: scale(160),
    height: verticalScale(60),
    alignSelf: 'center',
    marginBottom: verticalScale(spacing.md),
  },
  title: {
    textAlign: 'center',
    fontSize: ms(typography.h1),
    fontWeight: '700',
    marginBottom: verticalScale(spacing.xs),
  },
  brand: {
    fontSize: ms(typography.h1),
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: verticalScale(spacing.sm),
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: verticalScale(spacing.lg),
    fontSize: ms(typography.body),
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: ms(16),
    padding: ms(spacing.lg),
  },
  cardTitle: {
    fontSize: ms(typography.h3),
    fontWeight: '700',
    color: colors.black,
    marginBottom: verticalScale(spacing.md),
  },
  inputLabel: {
    fontSize: ms(typography.caption),
    color: colors.black,
    marginBottom: verticalScale(spacing.xs),
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: verticalScale(spacing.md),
  },
  countryCodeBox: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.black,
    borderRadius: ms(12),
    paddingHorizontal: ms(spacing.sm),
    height: verticalScale(48),
    marginRight: ms(spacing.sm),
    backgroundColor: colors.white,
  },
  flag: {
    fontSize: ms(16),
    marginRight: ms(6),
  },
  countryCode: {
    fontSize: ms(typography.body),
    fontWeight: '600',
    color: colors.black,
  },
  phoneInput: {
    flex: 1,
    height: verticalScale(48),
    borderWidth: 1,
    borderColor: colors.black,
    borderRadius: ms(12),
    paddingHorizontal: ms(spacing.sm),
    fontSize: ms(typography.body),
    color: colors.black,
    backgroundColor: colors.white,
  },
  helperText: {
    fontSize: ms(typography.caption),
    color: colors.black,
    opacity: 0.6,
    marginBottom: verticalScale(spacing.sm),
  },
  errorText: {
    fontSize: ms(typography.caption),
    color: colors.black,
    marginBottom: verticalScale(spacing.sm),
  },
  dividerText: {
    textAlign: 'center',
    marginVertical: verticalScale(spacing.sm),
    color: colors.black,
    fontSize: ms(typography.caption),
    opacity: 0.6,
  },
  otpRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: verticalScale(spacing.md),
  },
  otpBox: {
    width: ms(48),
    height: verticalScale(48),
    borderWidth: 1,
    borderColor: colors.black,
    borderRadius: ms(10),
    textAlign: 'center',
    fontSize: ms(typography.h3),
    fontWeight: '600',
    color: colors.black,
    backgroundColor: colors.white,
  },
  resendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: verticalScale(spacing.md),
  },
  resendHint: {
    fontSize: ms(typography.caption),
    color: colors.black,
    opacity: 0.6,
  },
  resendButton: {
    borderWidth: 1,
    borderColor: colors.black,
    borderRadius: ms(999),
    paddingVertical: verticalScale(6),
    paddingHorizontal: ms(spacing.sm),
    backgroundColor: colors.white,
  },
  resendButtonText: {
    fontSize: ms(typography.caption),
    color: colors.black,
    fontWeight: '600',
  },
  googleButton: {
    marginTop: verticalScale(spacing.md),
    height: verticalScale(48),
    borderRadius: ms(12),
    borderWidth: 1,
    borderColor: colors.black,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  googleIconCircle: {
    width: ms(30),
    height: ms(30),
    borderRadius: ms(15),
    borderWidth: moderateScale(1),
    borderColor: colors.black,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: ms(8),
    backgroundColor: colors.white,
  },
  googleIconImage: {
    width: ms(20),
    height: ms(20),
  },
  googleText: {
    color: colors.black,
    fontSize: ms(typography.body),
    fontWeight: '600',
  },
});

export default styles;
