import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { useTheme } from '../../constants';
import getStyles from './SettingsScreen.styles';

const SettingsScreen = () => {
  const { colors } = useTheme();
  const styles = getStyles(colors);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [locationEnabled, setLocationEnabled] = useState(true);
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Settings</Text>
      <Text style={styles.subtitle}>Manage your partner preferences and safety tools.</Text>

      <View style={styles.headerInfo}>
        <Text style={styles.headerName}>Aarav Driver</Text>
        <Text style={styles.headerMeta}>Fuel Delivery Partner • IF-2390</Text>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Partner ID</Text>
          <Text style={styles.rowValue}>IF-2390</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Phone</Text>
          <Text style={styles.rowValue}>+91 98XXXXXX12</Text>
        </View>
        <TouchableOpacity style={styles.linkRow}>
          <Text style={styles.linkText}>Edit Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.linkRow}>
          <Text style={styles.linkText}>Change Vehicle</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Notifications</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            thumbColor={colors.white}
            trackColor={{ false: colors.border, true: colors.primary }}
          />
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Units</Text>
          <Text style={styles.rowValue}>Liters</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Theme</Text>
          <View style={styles.choiceRow}>
            <TouchableOpacity style={styles.choiceChip}>
              <Text style={styles.choiceText}>System</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.choiceChip}>
              <Text style={styles.choiceText}>Light</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.choiceChip}>
              <Text style={styles.choiceText}>Dark</Text>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Location Sharing</Text>
          <Switch
            value={locationEnabled}
            onValueChange={setLocationEnabled}
            thumbColor={colors.white}
            trackColor={{ false: colors.border, true: colors.primary }}
          />
        </View>
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Support & Safety</Text>
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Help Center</Text>
          <Text style={styles.rowValue}>Open</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowLabel}>Report Issue</Text>
          <Text style={styles.rowValue}>Create</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.rowLabel}>SOS</Text>
          <Text style={styles.rowValue}>Call</Text>
        </View>
        <TouchableOpacity style={styles.dangerRow}>
          <Text style={styles.dangerText}>Log out</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default SettingsScreen;
