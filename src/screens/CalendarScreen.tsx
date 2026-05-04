import { StyleSheet, Text, View, ActivityIndicator } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useCryLog } from '../context/CryLogContext';

export default function CalendarScreen() {
  const { markedDates, isLoading } = useCryLog();

  if (isLoading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#C7709C" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your calendar</Text>
      <Text style={styles.subtitle}>
        Days with a dot are days you logged. You can tap through months to look
        back.
      </Text>

      <Calendar
        markedDates={markedDates}
        enableSwipeMonths
        theme={{
          calendarBackground: '#FFFFFF',
          backgroundColor: '#FFFFFF',
          dayTextColor: '#5C3D4D',
          textSectionTitleColor: '#9A8894',
          monthTextColor: '#5C3D4D',
          todayTextColor: '#C7709C',
          arrowColor: '#C7709C',
          selectedDayBackgroundColor: '#E8A0BF',
          selectedDayTextColor: '#FFFFFF',
        }}
        style={styles.calendar}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8FA',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  centered: {
    flex: 1,
    backgroundColor: '#FFF8FA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#5C3D4D',
    marginBottom: 8,
    paddingHorizontal: 8,
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 22,
    color: '#7A6570',
    marginBottom: 12,
    paddingHorizontal: 8,
  },
  calendar: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F5D6E2',
  },
});
