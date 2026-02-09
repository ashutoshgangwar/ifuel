import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { routes, useTheme } from '../../constants';
import StatusBar from '../../components/StatusBar';
import { FlowStepper, PrimaryButton } from '../../components';
import getStyles from './DeliveryScreen.styles';

const DeliveryScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const steps = ['Job', 'Delivery', 'Payment', 'Done'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colors.primary} barStyle="dark-content" translucent={false} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Delivery In Progress</Text>
        <Text style={styles.subheader}>Navigate to the delivery point and complete fueling.</Text>
        <FlowStepper steps={steps} currentStep={1} />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Delivery Point</Text>
          <Text style={styles.location}>#21, 12th Main, Indiranagar</Text>
          <Text style={styles.meta}>Customer: Rahul Mehta</Text>
          <Text style={styles.meta}>Fuel: Diesel • 80L</Text>
          <Text style={styles.meta}>Delivery Type: Home Delivery</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Safety Checklist</Text>
          <Text style={styles.bullet}>• Verify customer identity</Text>
          <Text style={styles.bullet}>• Check tank seal and nozzle</Text>
          <Text style={styles.bullet}>• Capture meter reading</Text>
        </View>

        <PrimaryButton
          title="Mark Delivered"
          onPress={() => navigation.navigate(routes.PAYMENT)}
          style={styles.primaryButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default DeliveryScreen;
