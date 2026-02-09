import React from 'react';
import {View, Text, ScrollView, TouchableOpacity, Image} from 'react-native';
import {useTheme, routes} from '../../constants';
import getStyles from './HomeScreen.styles';
import {PrimaryButton} from '../../components';
import StatusBar from '../../components/StatusBar';

const HomeScreen = ({navigation}) => {
  const {colors} = useTheme();
  const styles = getStyles(colors);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}>
      <StatusBar
        backgroundColor={colors.primary}
        barStyle="dark-content"
        translucent={false}
      />
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.profileButton}
          onPress={() => navigation.navigate(routes.PROFILE)}>
          <Text style={styles.profileInitials}>AD</Text>
        </TouchableOpacity>
        <View style={styles.headerRight}>
          <Text style={styles.shiftTitle}>iFuel</Text>
        </View>
      </View>

      <View style={styles.heroCard}>
        <View style={styles.heroTextBlock}>
          <Text style={styles.heroTitle}>Ready for Today’s Deliveries</Text>
          <Text style={styles.heroSubtitle}>
            Review your route, accept jobs, and stay on time.
          </Text>
          <PrimaryButton
            title="Start Shift"
            onPress={() => navigation.navigate(routes.SETTINGS)}
            style={styles.heroButton}
          />
        </View>
      </View>

      <View style={styles.quickActions}>
        <Text style={styles.sectionTitle}>Partner Actions</Text>
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.actionCard}
            onPress={() => navigation.navigate(routes.JOB_REQUEST)}>
            <Text style={styles.actionEmoji}>✅</Text>
            <Text style={styles.actionLabel}>Accept Job</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionEmoji}>⛽</Text>
            <Text style={styles.actionLabel}>Fuel Load</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionCard}>
            <Text style={styles.actionEmoji}>⚠️</Text>
            <Text style={styles.actionLabel}>Report Issue</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>6/6</Text>
          <Text style={styles.statLabel}>Jobs Today</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>92%</Text>
          <Text style={styles.statLabel}>On Time</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>₹4,820</Text>
          <Text style={styles.statLabel}>Earnings</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Today’s Schedule</Text>
        <View style={styles.orderCard}>
          <Text style={styles.orderTitle}>08:30 AM · Steel Plant</Text>
          <Text style={styles.orderSubtitle}>Diesel • 120L · Bay 3</Text>
        </View>
        <View style={styles.orderCard}>
          <Text style={styles.orderTitle}>11:15 AM · City Logistics</Text>
          <Text style={styles.orderSubtitle}>Petrol • 80L · Dock 2</Text>
        </View>
      </View>

      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>Partner Support 24/7</Text>
        <Text style={styles.bannerSubtitle}>
          Dispatch help, safety checklist, and SOS anytime.
        </Text>
      </View>

      <View style={styles.bottomTagline}>
        <Image
          source={require('../../assets/img/iFuel-Logo.webp')}
          style={styles.logo}
          resizeMode="contain"
        />

        <Text style={styles.taglineTitle}>
          India’s first home-delivery fuel app ❤️
        </Text>
      </View>
    </ScrollView>
  );
};

export default HomeScreen;
