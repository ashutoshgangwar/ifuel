import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { routes, useTheme } from '../../constants';
import StatusBar from '../../components/StatusBar';
import { FlowStepper, PrimaryButton } from '../../components';
import getStyles from './JobDoneScreen.styles';

const JobDoneScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const steps = ['Job', 'Delivery', 'Payment', 'Done'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colors.primary} barStyle="dark-content" translucent={false} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <FlowStepper steps={steps} currentStep={3} />
        <View style={styles.card}>
          <Text style={styles.title}>Job Completed</Text>
          <Text style={styles.subtitle}>Payment received and delivery marked done.</Text>
          <View style={styles.summary}>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Job ID</Text>
              <Text style={styles.value}>#IF-2031</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Total Collected</Text>
              <Text style={styles.value}>₹4,520</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.label}>Customer</Text>
              <Text style={styles.value}>Rahul Mehta</Text>
            </View>
          </View>
        </View>

        <PrimaryButton
          title="Back to Home"
          onPress={() => navigation.replace(routes.MAIN)}
          style={styles.primaryButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default JobDoneScreen;
