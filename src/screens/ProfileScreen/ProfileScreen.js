import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { useTheme } from '../../constants';
import getStyles from './ProfileScreen.styles';

const ProfileScreen = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.headerCard}>
        <View style={styles.avatarWrapper}>
          <Text style={styles.avatarText}>AD</Text>
        </View>
        <View style={styles.headerInfo}>
          <Text style={styles.name}>Aarav Driver</Text>
          <Text style={styles.role}>Fuel Delivery Partner</Text>
          <Text style={styles.meta}>WB 32 XX 1234 • Tanker</Text>
        </View>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>92%</Text>
          <Text style={styles.statLabel}>On-time</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>4.8</Text>
          <Text style={styles.statLabel}>Safety</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>24</Text>
          <Text style={styles.statLabel}>Jobs/Week</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Account</Text>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Phone</Text>
          <Text style={styles.rowValue}>+91 98XXXXXX12</Text>
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>License</Text>
          <Text style={styles.rowValue}>Verified</Text>
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Depot</Text>
          <Text style={styles.rowValue}>Kolkata East</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Documents</Text>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Vehicle RC</Text>
          <Text style={styles.rowValue}>Uploaded</Text>
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Insurance</Text>
          <Text style={styles.rowValue}>Valid till Sep 2026</Text>
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>ID Proof</Text>
          <Text style={styles.rowValue}>Verified</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Payout</Text>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Weekly Payout</Text>
          <Text style={styles.rowValue}>₹18,450</Text>
        </View>
        <View style={styles.rowItem}>
          <Text style={styles.rowLabel}>Next Payout</Text>
          <Text style={styles.rowValue}>Fri, 14 Feb</Text>
        </View>
      </View>
    </ScrollView>
  );
};

export default ProfileScreen;
