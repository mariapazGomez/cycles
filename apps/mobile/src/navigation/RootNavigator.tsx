import React, { useCallback, useState } from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { NavigationContainer, createNavigationContainerRef } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../store/AuthContext';
import { LoginScreen } from '../screens/LoginScreen';
import { AchievementsScreen, HomeScreen } from '../screens/HomeScreen';
import { CalendarScreen } from '../screens/CalendarScreen';
import { FloatingTabBar } from '../components/FloatingTabBar';
import { useReduceMotion } from '../hooks/useReduceMotion';
import { slideInterpolator, slideSpec } from './tabTransition';
import { BrandSplash } from '../components/BrandSplash';
import { WelcomeCurtain } from '../components/login/WelcomeCurtain';
import { ExerciseLogScreen } from '../screens/ExerciseLogScreen';
import { SessionFeedbackScreen } from '../screens/SessionFeedbackScreen';
import { ShareSessionScreen } from '../screens/ShareSessionScreen';
import { SessionDetailScreen } from '../screens/SessionDetailScreen';
import { NotificationsScreen } from '../screens/NotificationsScreen';
import { AccountScreen } from '../screens/AccountScreen';
import { PolicyAcceptanceScreen } from '../screens/PolicyAcceptanceScreen';
import type { AppStackParamList, TabParamList } from './types';
import { TourProvider } from '../store/TourContext';
import { TourOverlay } from '../components/tour/TourOverlay';
import { NoveltyLayer } from '../components/novelty/NoveltyLayer';
import { colors } from '../theme/colors';

const navigationRef = createNavigationContainerRef<AppStackParamList>();
const Stack = createNativeStackNavigator<AppStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Las pestañas viven dentro de la pila: así el registro de serie y el cierre
// de sesión se abren a pantalla completa, sin la isla.
function Tabs() {
  const reduceMotion = useReduceMotion();
  return (
    <Tab.Navigator
      initialRouteName="Home"
      tabBar={props => <FloatingTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        // Sin movimiento si la persona lo pidió en los ajustes del sistema.
        ...(reduceMotion ? { animation: 'none' as const } : { transitionSpec: slideSpec, sceneStyleInterpolator: slideInterpolator }),
      }}>
      <Tab.Screen name="Calendar" component={CalendarScreen} />
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Achievements" component={AchievementsScreen} />
    </Tab.Navigator>
  );
}

export function RootNavigator() {
  const { status, user, welcome, endWelcome } = useAuth();
  const reduceMotion = useReduceMotion();
  // La animación de marca corre una vez por apertura de la app, no al volver
  // de segundo plano: el estado vive mientras la app esté abierta.
  const [splashDone, setSplashDone] = useState(false);
  const finishSplash = useCallback(() => setSplashDone(true), []);
  // Pantalla enfocada: la guía de primer uso sabe así en qué pestaña está la persona.
  const [route, setRoute] = useState<string | undefined>(undefined);
  const syncRoute = useCallback(() => setRoute(navigationRef.getCurrentRoute()?.name), []);
  const goToday = useCallback(() => {
    if (navigationRef.isReady()) {
      navigationRef.navigate('Tabs', { screen: 'Home' });
    }
  }, []);
  const nextTourTab = useCallback((step: number) => {
    if (!navigationRef.isReady()) return;
    const target = ['Calendar', 'Home', 'Achievements'][step] as 'Calendar' | 'Home' | 'Achievements';
    navigationRef.navigate('Tabs', { screen: target });
  }, []);

  if (!splashDone) {
    return (
      <>
        <StatusBar barStyle="light-content" />
        <BrandSplash ready={status !== 'loading'} onFinish={finishSplash} />
      </>
    );
  }

  // Quien aún no aceptó la versión vigente de los Términos y la Política no
  // entra a la app hasta aceptarla (T-147).
  if (status === 'signedIn' && user?.needsPolicyAcceptance) {
    return (
      <View style={styles.root}>
        <PolicyAcceptanceScreen />
        {welcome && <WelcomeCurtain onDone={endWelcome} reduceMotion={reduceMotion} />}
      </View>
    );
  }

  return (
    <TourProvider route={route} onGoToday={goToday} onNext={nextTourTab}>
      <View style={styles.root}>
        <NavigationContainer ref={navigationRef} onReady={syncRoute} onStateChange={syncRoute}>
          {status === 'signedOut' ? (
            <LoginScreen />
          ) : (
            <Stack.Navigator screenOptions={{ headerTintColor: colors.blue }}>
              <Stack.Screen name="Tabs" component={Tabs} options={{ headerShown: false }} />
              <Stack.Screen
                name="ExerciseLog"
                component={ExerciseLogScreen}
                options={{ title: '' }}
              />
              <Stack.Screen name="SessionDetail" component={SessionDetailScreen} options={{ title: '' }} />
              <Stack.Screen name="Notifications" component={NotificationsScreen} options={{ headerShown: false }} />
              <Stack.Screen name="Account" component={AccountScreen} options={{ headerShown: false }} />
              <Stack.Screen
                name="SessionFeedback"
                component={SessionFeedbackScreen}
                options={{ title: '', presentation: 'modal' }}
              />
              <Stack.Screen
                name="ShareSession"
                component={ShareSessionScreen}
                options={{ headerShown: false, presentation: 'modal' }}
              />
            </Stack.Navigator>
          )}
        </NavigationContainer>
        <TourOverlay />
        <NoveltyLayer route={route} />
        {welcome && <WelcomeCurtain onDone={endWelcome} reduceMotion={reduceMotion} />}
      </View>
    </TourProvider>
  );
}

const styles = StyleSheet.create({ root: { flex: 1 } });
