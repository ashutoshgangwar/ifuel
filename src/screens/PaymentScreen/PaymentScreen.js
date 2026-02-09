import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { routes, useTheme } from '../../constants';
import StatusBar from '../../components/StatusBar';
import { FlowStepper, PrimaryButton } from '../../components';
import getStyles from './PaymentScreen.styles';

const PaymentScreen = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const steps = ['Job', 'Delivery', 'Payment', 'Done'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar backgroundColor={colors.primary} barStyle="dark-content" translucent={false} />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Collect Payment</Text>
        <Text style={styles.subheader}>Confirm the amount and receive payment from the customer.</Text>
        <FlowStepper steps={steps} currentStep={2} />

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Amount Summary</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Fuel</Text>
            <Text style={styles.value}>₹4,400</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Delivery Fee</Text>
            <Text style={styles.value}>₹120</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Taxes</Text>
            <Text style={styles.value}>₹0</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Total</Text>
            <Text style={styles.total}>₹4,520</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment Mode</Text>
          <Text style={styles.mode}>Cash / UPI / Card</Text>
          <Text style={styles.note}>Select the mode and collect confirmation from customer.</Text>
        </View>

        <PrimaryButton
          title="Confirm Payment"
          onPress={() => navigation.navigate(routes.JOB_DONE)}
          style={styles.primaryButton}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default PaymentScreen;
