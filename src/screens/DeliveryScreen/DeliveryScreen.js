import React from 'react';
import {View, Text, ScrollView, TouchableOpacity} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {routes, useTheme} from '../../constants';
import StatusBar from '../../components/StatusBar';
import {FlowStepper, PrimaryButton} from '../../components';
import getStyles from './DeliveryScreen.styles';

const DeliveryScreen = ({navigation}) => {
  const {colors} = useTheme();
  const styles = getStyles(colors);
  const steps = ['Job', 'Delivery', 'Payment', 'Done'];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        backgroundColor={colors.primary}
        barStyle="dark-content"
        translucent={false}
      />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Delivery In Progress</Text>
          <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Trip Summary</Text>
          <View style={styles.summaryRow}>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIconWrap}>
                <Text style={styles.summaryIcon}>⏱️</Text>
              </View>
              <Text style={styles.summaryValue}>35 min</Text>
              <Text style={styles.summaryLabel}>ETA</Text>
            </View>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIconWrap}>
                <Text style={styles.summaryIcon}>📍</Text>
              </View>
              <Text style={styles.summaryValue}>6.2 km</Text>
              <Text style={styles.summaryLabel}>Distance</Text>
            </View>
            <View style={styles.summaryCard}>
              <View style={styles.summaryIconWrap}>
                <Text style={styles.summaryIcon}>⛽</Text>
              </View>
              <Text style={styles.summaryValue}>IF-2031</Text>
              <Text style={styles.summaryLabel}>Order ID</Text>
            </View>
          </View>
        </View>
        <FlowStepper steps={steps} currentStep={1} />
        <View style={styles.sectionBlock}>
          <View style={styles.card}>
            <View style={styles.customerRow}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>RM</Text>
              </View>
              <View style={styles.customerInfo}>
                <Text style={styles.customerName}>Rahul Mehta</Text>
                <Text style={styles.customerMeta}>Customer</Text>
              </View>
            </View>
            <View style={styles.customerMetaRow}>
              <View style={styles.chip}>
                <Text style={styles.chipText}>Diesel</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>80L</Text>
              </View>
              <View style={styles.chip}>
                <Text style={styles.chipText}>Home Delivery</Text>
              </View>
            </View>
            <View style={styles.cardDivider} />
            <View style={styles.deliveryPointRow}>
              <View style={styles.deliveryContent}>
                <View style={styles.deliveryTitleRow}>
                  <View style={styles.deliveryActionsGroup}>
                    <TouchableOpacity style={styles.deliveryActionButtonSecondary}>
                      <Text style={styles.deliveryActionIcon}>📞</Text>
                      <Text style={styles.deliveryActionTextDark}>Call</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.deliveryActionButton}>
                      <Text style={styles.deliveryActionIcon}>🧭</Text>
                      <Text style={styles.deliveryActionText}>Navigate</Text>
                    </TouchableOpacity>
                  </View>
                </View>
                <Text style={styles.location}>21, 12th Main, Indiranagar</Text>
                <View style={styles.deliveryInfoRow}>
                  <Text style={styles.deliveryInfoIcon}>📌</Text>
                  <Text style={styles.deliveryInfoText}>Nearest landmark: Metro Station</Text>
                </View>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.sectionBlock}>
          <Text style={styles.sectionTitle}>Checklist</Text>
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Safety Checklist</Text>
            <View style={styles.checklistItem}>
              <Text style={styles.checkIcon}>✅</Text>
              <Text style={styles.checkText}>Verify customer identity</Text>
            </View>
            <View style={styles.checklistItem}>
              <Text style={styles.checkIcon}>✅</Text>
              <Text style={styles.checkText}>Check tank seal and nozzle</Text>
            </View>
            <View style={styles.checklistItem}>
              <Text style={styles.checkIcon}>✅</Text>
              <Text style={styles.checkText}>Capture meter reading</Text>
            </View>
          </View>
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
