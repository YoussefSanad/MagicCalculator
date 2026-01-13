import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus, Platform } from 'react-native';
import * as Notifications from 'expo-notifications';

/**
 * Configure notification behavior
 * Silent notifications that don't show as banners during performance
 */
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowBanner: false,
    shouldShowList: true,
  }),
});

interface UseNotificationProps {
  getMemoryContent: () => string;
  hasMemory: () => boolean;
  clearMemory?: () => void;
}

export const useNotification = ({ getMemoryContent, hasMemory, clearMemory }: UseNotificationProps) => {
  const appState = useRef<AppStateStatus>(AppState.currentState);
  const lastNotificationId = useRef<string | null>(null);

  /**
   * Request notification permissions on mount
   */
  const requestPermissions = async () => {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== 'granted') {
      console.log('Notification permissions not granted');
      return false;
    }

    return true;
  };

  /**
   * Send a notification with the stored numbers
   */
  const sendMemoryNotification = async () => {
    // Only send if there's memory to show
    if (!hasMemory()) {
      return;
    }

    const memoryContent = getMemoryContent();

    try {
      // Cancel previous notification if exists
      if (lastNotificationId.current) {
        await Notifications.dismissNotificationAsync(lastNotificationId.current);
      }

      // Schedule the notification immediately
      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: 'Calculator',
          body: memoryContent,
          sound: false,
          priority: Notifications.AndroidNotificationPriority.HIGH,
        },
        trigger: null, // Show immediately
      });

      lastNotificationId.current = notificationId;
    } catch (error) {
      console.error('Error sending notification:', error);
    }
  };

  /**
   * Clear the notification when app comes to foreground
   */
  const clearNotification = async () => {
    try {
      if (lastNotificationId.current) {
        await Notifications.dismissNotificationAsync(lastNotificationId.current);
        lastNotificationId.current = null;
      }
      // Clear memory after notification is dismissed
      if (clearMemory) {
        clearMemory();
      }
    } catch (error) {
      console.error('Error clearing notification:', error);
    }
  };

  /**
   * Handle app state changes
   */
  const handleAppStateChange = async (nextAppState: AppStateStatus) => {
    const previousState = appState.current;

    // App is going to background or inactive (home button pressed)
    if (previousState === 'active' && (nextAppState === 'background' || nextAppState === 'inactive')) {
      await sendMemoryNotification();
    }

    // App is coming to foreground
    if ((previousState === 'background' || previousState === 'inactive') && nextAppState === 'active') {
      await clearNotification();
    }

    appState.current = nextAppState;
  };

  /**
   * Setup notification system on mount
   */
  useEffect(() => {
    // Request permissions
    requestPermissions();

    // Subscribe to app state changes
    const subscription = AppState.addEventListener('change', handleAppStateChange);

    // Cleanup on unmount
    return () => {
      subscription.remove();
    };
  }, [getMemoryContent, hasMemory]);

  return {
    sendMemoryNotification,
    clearNotification,
  };
};
