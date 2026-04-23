import React from 'react';
import { 
  createDrawerNavigator, 
  DrawerContentScrollView, 
  DrawerItemList, 
  DrawerItem 
} from '@react-navigation/drawer';
import { DashboardScreen } from '../screens/DashboardScreen';
import { AddWorkoutScreen } from '../screens/AddWorkoutScreen';
import { HistoryScreen } from '../screens/HistoryScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { AIScreen } from '../screens/AIScreen';
import { useAuth } from '../context/AuthContext';
import { Colors } from '../utils/theme';
import { LayoutDashboard, PlusCircle, History, User, Bot } from 'lucide-react-native';

const Drawer = createDrawerNavigator();

const CustomDrawerContent = (props: any) => {
  const { logout } = useAuth();
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
      <DrawerItemList {...props} />
      <DrawerItem 
        label="Logout" 
        onPress={() => logout()} 
        labelStyle={{ color: Colors.error }}
      />
    </DrawerContentScrollView>
  );
};

export const DrawerNavigator = () => {
  return (
    <Drawer.Navigator 
      drawerContent={props => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: { backgroundColor: Colors.surface, elevation: 0 },
        headerTintColor: Colors.onSurface,
        drawerActiveTintColor: Colors.primary,
        drawerInactiveTintColor: Colors.onSurface,
        drawerStyle: { backgroundColor: Colors.surface },
      }}
    >
      <Drawer.Screen 
        name="Dashboard" 
        component={DashboardScreen} 
        options={{
          drawerIcon: ({ color }) => <LayoutDashboard size={20} color={color} />
        }}
      />
      <Drawer.Screen 
        name="Add Workout" 
        component={AddWorkoutScreen} 
        options={{
          drawerIcon: ({ color }) => <PlusCircle size={20} color={color} />
        }}
      />
      <Drawer.Screen 
        name="History" 
        component={HistoryScreen} 
        options={{
          drawerIcon: ({ color }) => <History size={20} color={color} />
        }}
      />
      <Drawer.Screen 
        name="Profile" 
        component={ProfileScreen} 
        options={{
          drawerIcon: ({ color }) => <User size={20} color={color} />
        }}
      />
      <Drawer.Screen 
        name="AI Coach" 
        component={AIScreen} 
        options={{
          drawerIcon: ({ color }) => <Bot size={20} color={color} />
        }}
      />
    </Drawer.Navigator>
  );
};
