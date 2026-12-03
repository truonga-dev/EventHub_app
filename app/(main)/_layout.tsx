/**
 * Main App Layout — Custom Bottom Tab Navigator
 * Figma: Home (node 704:6768)
 */
import React from 'react';
import { StyleSheet, View, TouchableOpacity } from 'react-native';
import { Tabs, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Colors } from '../../constants/Colors';
import { FontFamily, FontSize } from '../../constants/Typography';

type TabIconBaseName = 'compass' | 'calendar' | 'location' | 'person';

function tabIcon(name: TabIconBaseName, focused: boolean, size: number) {
  return (
    <Ionicons
      name={focused ? name : `${name}-outline`}
      size={size}
      color={focused ? Colors.primary : Colors.textHint}
    />
  );
}

export default function MainLayout() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: Colors.primary,
          tabBarInactiveTintColor: Colors.textHint,
          tabBarLabelStyle: styles.tabLabel,
        }}
      >
        <Tabs.Screen
          name="(home)"
          options={{
            title: 'Explore',
            tabBarIcon: ({ focused, size }) => tabIcon('compass', focused, size),
          }}
        />
        <Tabs.Screen
          name="events"
          options={{
            title: 'Events',
            tabBarIcon: ({ focused, size }) => tabIcon('calendar', focused, size),
            tabBarItemStyle: { marginRight: 24 },
          }}
        />
        <Tabs.Screen
          name="map"
          options={{
            title: 'Map',
            tabBarIcon: ({ focused, size }) => tabIcon('location', focused, size),
            tabBarItemStyle: { marginLeft: 24 },
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: 'Profile',
            tabBarIcon: ({ focused, size }) => tabIcon('person', focused, size),
          }}
        />
      </Tabs>

      {/* Centered Floating Action Button (FAB) */}
      <View style={styles.fabWrapper} pointerEvents="box-none">
        <TouchableOpacity
          style={styles.fab}
          activeOpacity={0.85}
          onPress={() => router.push('/create' as any)}
        >
          <View style={styles.fabInner}>
            <Ionicons name="add" size={18} color={Colors.primary} />
          </View>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
  },
  tabBar: {
    backgroundColor: Colors.white,
    borderTopWidth: 0,
    height: 76,
    paddingBottom: 12,
    paddingTop: 10,
    shadowColor: '#505588',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 10,
  },
  tabLabel: {
    fontFamily: FontFamily.medium,
    fontSize: FontSize.xs,
    marginTop: 2,
  },
  fabWrapper: {
    position: 'absolute',
    bottom: 46,
    alignSelf: 'center',
    zIndex: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fab: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.38,
    shadowRadius: 14,
    elevation: 8,
  },
  fabInner: {
    width: 22,
    height: 22,
    backgroundColor: Colors.white,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
