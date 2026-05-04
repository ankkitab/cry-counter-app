import { Pressable, StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { useCryLog } from '../context/CryLogContext';

export default function HomeScreen() {
  const { todayCount, isLoading, logCryToday } = useCryLog();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#C7709C" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>How are you doing?</Text>
      <Text style={styles.subtitle}>
        If you need to log a moment, that is okay. This is a soft place to keep
        track.
      </Text>

      <View style={styles.card}>
        <Text style={styles.countLabel}>Today</Text>
        <Text style={styles.countValue}>
          {todayCount === 0
            ? 'No logs yet'
            : `${todayCount} ${todayCount === 1 ? 'moment' : 'moments'} logged`}
        </Text>

        <Pressable
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
          onPress={() => void logCryToday()}
          accessibilityRole="button"
          accessibilityLabel="Log that I cried today"
        >
          <Text style={styles.buttonText}>I cried today</Text>
        </Pressable>
      </View>

      <Text style={styles.hint}>
        Open the Calendar tab to see which days you have marked.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8FA',
    paddingHorizontal: 24,
    paddingTop: 28,
  },
  centered: {
    flex: 1,
    backgroundColor: '#FFF8FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#5C3D4D',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    color: '#7A6570',
    marginBottom: 28,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 22,
    borderWidth: 1,
    borderColor: '#F5D6E2',
  },
  countLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#A08090',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    marginBottom: 6,
  },
  countValue: {
    fontSize: 18,
    color: '#5C3D4D',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#E8A0BF',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonPressed: {
    opacity: 0.88,
  },
  buttonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  hint: {
    marginTop: 22,
    fontSize: 14,
    lineHeight: 20,
    color: '#9A8894',
  },
});
