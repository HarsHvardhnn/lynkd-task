import React, { useState } from 'react';
import {
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  View,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/RootNavigator';
import DateTimePicker from '@react-native-community/datetimepicker';

type AvailabilityNavProp = NativeStackNavigationProp<RootStackParamList, 'Availability'>;

type Day = {
  label: string;
  selected: boolean;
};

const AvailabilityScreen: React.FC = () => {
  const navigation = useNavigation<AvailabilityNavProp>();
  const [days, setDays] = useState<Day[]>([
    { label: 'Mon', selected: true },
    { label: 'Tue', selected: true },
    { label: 'Wed', selected: true },
    { label: 'Thu', selected: true },
    { label: 'Fri', selected: true },
    { label: 'Sat', selected: false },
    { label: 'Sun', selected: false },
  ]);

  const [openTime, setOpenTime] = useState<string>('09:00 AM');
  const [closeTime, setCloseTime] = useState<string>('09:00 PM');
  const [showPicker, setShowPicker] = useState(false);
  const [pickerMode, setPickerMode] = useState<'open' | 'close'>('open');
  const [openDate, setOpenDate] = useState(new Date(0, 0, 0, 9, 0)); // 9 AM
  const [closeDate, setCloseDate] = useState(new Date(0, 0, 0, 21, 0)); // 9 PM
  console.log('Availability Screen');

  const toggleDay = (index: number) => {
    console.log('TOGGLE DAY:', days[index].label);
    const updated = [...days];
    updated[index].selected = !updated[index].selected;
    setDays(updated);
  };

  const formatTime = (date: Date) => {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    const displayMinutes = minutes.toString().padStart(2, '0');
    return `${displayHours}:${displayMinutes} ${ampm}`;
  };

  const openTimePicker = (mode: 'open' | 'close') => {
    setPickerMode(mode);
    setShowPicker(true);
  };

  const onTimeChange = (event: any, selectedDate?: Date) => {
    setShowPicker(false);
    if (selectedDate) {
      if (pickerMode === 'open') {
        setOpenDate(selectedDate);
        setOpenTime(formatTime(selectedDate));
        console.log('OPEN TIME SET:', formatTime(selectedDate));
      } else {
        setCloseDate(selectedDate);
        setCloseTime(formatTime(selectedDate));
        console.log('CLOSE TIME SET:', formatTime(selectedDate));
      }
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Availability</Text>
        <Text style={styles.subtitle}>
          Set your working days and timings
        </Text>

        {/* Days */}
        <Text style={styles.label}>Working Days</Text>
        <View style={styles.daysRow}>
          {days.map((day, index) => (
            <TouchableOpacity
              key={day.label}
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
        <Text style={[styles.label, { marginTop: 32 }]}>
          Timings
        </Text>

        <View style={styles.timeRow}>
          <TouchableOpacity style={styles.timeBox} onPress={() => openTimePicker('open')}>
            <Text style={styles.timeLabel}>Open</Text>
            <Text style={styles.timeValue}>{openTime}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.timeBox} onPress={() => openTimePicker('close')}>
            <Text style={styles.timeLabel}>Close</Text>
            <Text style={styles.timeValue}>{closeTime}</Text>
          </TouchableOpacity>
        </View>

        {/* Continue */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('ShopImages')}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </ScrollView>

      {showPicker && (
        <DateTimePicker
          value={pickerMode === 'open' ? openDate : closeDate}
          mode="time"
          is24Hour={false}
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={onTimeChange}
        />
      )}
    </SafeAreaView>
  );
};

export default AvailabilityScreen;

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#000',
  },
  container: {
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    color: '#aaa',
    marginBottom: 32,
    fontSize: 14,
  },
  label: {
    color: '#ccc',
    marginBottom: 12,
    fontSize: 13,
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
  button: {
    backgroundColor: '#FFD600',
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
