import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker, {
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';

/* =========================
   TYPES
========================= */
type Day = {
  key: string;
  label: string;
  selected: boolean;
};

type PickerType = 'OPEN' | 'CLOSE' | null;

/* =========================
   HELPERS
========================= */
const formatTime = (date: Date) => {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;

  return `${hours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
};

/* =========================
   COMPONENT
========================= */
const EditAvailabilityScreen: React.FC = () => {
  const [days, setDays] = useState<Day[]>([
    { key: 'mon', label: 'Mon', selected: true },
    { key: 'tue', label: 'Tue', selected: true },
    { key: 'wed', label: 'Wed', selected: true },
    { key: 'thu', label: 'Thu', selected: true },
    { key: 'fri', label: 'Fri', selected: true },
    { key: 'sat', label: 'Sat', selected: true },
    { key: 'sun', label: 'Sun', selected: false },
  ]);

  const [openTime, setOpenTime] = useState<Date>(
    new Date(2024, 0, 1, 9, 0)
  );
  const [closeTime, setCloseTime] = useState<Date>(
    new Date(2024, 0, 1, 21, 0)
  );

  const [pickerType, setPickerType] = useState<PickerType>(null);

  const toggleDay = (index: number) => {
    const updated = [...days];
    updated[index].selected = !updated[index].selected;
    setDays(updated);
  };

  const onTimeChange = (
    _: DateTimePickerEvent,
    selectedDate?: Date
  ) => {
    if (!selectedDate) {
      setPickerType(null);
      return;
    }

    if (pickerType === 'OPEN') {
      setOpenTime(selectedDate);
    } else if (pickerType === 'CLOSE') {
      setCloseTime(selectedDate);
    }

    if (Platform.OS !== 'ios') {
      setPickerType(null);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        {/* Header */}
        <Text style={styles.title}>Edit Availability</Text>
        <Text style={styles.subtitle}>
          Set your working days and hours
        </Text>

        {/* Days */}
        <Text style={styles.sectionTitle}>Working Days</Text>
        <View style={styles.daysRow}>
          {days.map((day, index) => (
            <TouchableOpacity
              key={day.key}
              style={[
                styles.dayChip,
                day.selected && styles.dayChipSelected,
              ]}
              onPress={() => toggleDay(index)}
            >
              <Text
                style={[
                  styles.dayText,
                  day.selected && styles.dayTextSelected,
                ]}
              >
                {day.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Time */}
        <Text style={[styles.sectionTitle, { marginTop: 28 }]}>
          Timings
        </Text>

        <View style={styles.timeRow}>
          <TouchableOpacity
            style={styles.timeBox}
            onPress={() => setPickerType('OPEN')}
          >
            <Text style={styles.timeLabel}>Open</Text>
            <Text style={styles.timeValue}>
              {formatTime(openTime)}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.timeBox}
            onPress={() => setPickerType('CLOSE')}
          >
            <Text style={styles.timeLabel}>Close</Text>
            <Text style={styles.timeValue}>
              {formatTime(closeTime)}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Save */}
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={() => console.log('SAVE AVAILABILITY')}
        >
          <Text style={styles.saveText}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Time Picker */}
      {pickerType && (
        <DateTimePicker
          value={pickerType === 'OPEN' ? openTime : closeTime}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onTimeChange}
        />
      )}
    </SafeAreaView>
  );
};

export default EditAvailabilityScreen;

/* =========================
   STYLES
========================= */
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    padding: 16,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 4,
  },
  subtitle: {
    color: '#aaa',
    fontSize: 13,
    marginBottom: 24,
  },
  sectionTitle: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
    marginBottom: 12,
  },
  daysRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  dayChip: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
  },
  dayChipSelected: {
    backgroundColor: '#FFD600',
    borderColor: '#FFD600',
  },
  dayText: {
    color: '#ccc',
    fontSize: 13,
  },
  dayTextSelected: {
    color: '#000',
    fontWeight: '600',
  },
  timeRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 32,
  },
  timeBox: {
    flex: 1,
    backgroundColor: '#1c1c1c',
    borderRadius: 12,
    padding: 16,
  },
  timeLabel: {
    color: '#aaa',
    fontSize: 12,
    marginBottom: 6,
  },
  timeValue: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
  },
  saveBtn: {
    backgroundColor: '#FFD600',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 15,
  },
});
