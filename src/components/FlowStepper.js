import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { moderateScale, verticalScale } from 'react-native-size-matters';
import { spacing, typography, useTheme } from '../constants';

const SCALE_FACTOR = 0.35;
const ms = (value) => moderateScale(value, SCALE_FACTOR);

const FlowStepper = ({ steps, currentStep, style }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <View style={[styles.container, style]}>
      <Text style={styles.title}>Job Progress</Text>
      <View style={styles.row}>
        {steps.map((label, index) => {
          const isActive = index <= currentStep;
          const isLast = index === steps.length - 1;
          const connectorActive = index < currentStep;

          return (
            <React.Fragment key={`${label}-${index}`}>
              <View style={styles.stepItem}>
                <View
                  style={[
                    styles.circle,
                    isActive ? styles.circleActive : styles.circleInactive,
                  ]}
                >
                  <Text
                    style={[
                      styles.stepIndex,
                      isActive ? styles.stepIndexActive : styles.stepIndexInactive,
                    ]}
                  >
                    {index + 1}
                  </Text>
                </View>
              </View>
              {!isLast ? (
                <View
                  style={[
                    styles.connector,
                    connectorActive ? styles.connectorActive : styles.connectorInactive,
                  ]}
                />
              ) : null}
            </React.Fragment>
          );
        })}
      </View>
    </View>
  );
};

const getStyles = (colors) =>
  StyleSheet.create({
    container: {
      marginBottom: ms(spacing.lg),
      backgroundColor: colors.surface,
      borderRadius: ms(18),
      padding: ms(spacing.lg),
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.text,
      shadowOpacity: 0.08,
      shadowRadius: ms(10),
      shadowOffset: { width: 0, height: 6 },
      elevation: 3,
    },
    title: {
      fontSize: ms(typography.h2),
      fontWeight: '700',
      color: colors.text,
      marginBottom: verticalScale(spacing.sm),
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'nowrap',
      width: '100%',
    },
    stepItem: {
      alignItems: 'center',
      flex: 1,
      paddingHorizontal: ms(2),
    },
    circle: {
      width: ms(44),
      height: ms(44),
      borderRadius: ms(22),
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: moderateScale(2),
      borderColor: colors.border,
    },
    circleActive: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    circleInactive: {
      backgroundColor: colors.border,
    },
    stepIndex: {
      fontSize: ms(typography.h3),
      fontWeight: '700',
    },
    stepIndexActive: {
      color: colors.white,
    },
    stepIndexInactive: {
      color: colors.text,
    },
    connector: {
      height: ms(4),
      flex: 0.6,
      minWidth: ms(10),
      marginHorizontal: ms(4),
      borderRadius: ms(4),
    },
    connectorActive: {
      backgroundColor: colors.primary,
    },
    connectorInactive: {
      backgroundColor: colors.border,
    },
  });

export default FlowStepper;
