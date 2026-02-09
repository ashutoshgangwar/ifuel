import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { routes } from '../../constants';
import StatusBar from '../../components/StatusBar';
import { FlowStepper, PrimaryButton } from '../../components';
import styles from './JobRequestScreen.styles';
import colors from '../../constants/colors';

const JobRequestScreen = ({ navigation }) => {
  const steps = ['Job', 'Delivery', 'Payment', 'Done'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colors.primary} barStyle="dark-content" translucent={false} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>New Delivery Job</Text>
        <Text style={styles.subheader}>Review details and accept the job.</Text>
        <FlowStepper steps={steps} currentStep={0} />

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>Job Details</Text>
              <Text style={styles.cardSubtitle}>Fuel delivery request</Text>
            </View>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>NEW</Text>
            </View>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Customer</Text>
            <Text style={styles.value}>Rahul Mehta</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Fuel Type</Text>
            <Text style={styles.value}>Diesel • 80L</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.label}>Delivery Point</Text>
            <Text style={styles.value}>Indiranagar, Bengaluru</Text>
          </View>
          <View style={styles.detailRowLast}>
            <Text style={styles.label}>ETA</Text>
            <Text style={styles.value}>35 mins</Text>
          </View>
        </View>

        <PrimaryButton
          title="Accept Job"
          onPress={() => navigation.navigate(routes.DELIVERY)}
          style={styles.primaryButton}
        />
        <PrimaryButton
          title="Decline"
          onPress={() => navigation.goBack()}
          style={styles.secondaryButton}
          textStyle={styles.secondaryText}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default JobRequestScreen;
