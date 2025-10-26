import React, { useState } from 'react';
import { gql, useMutation } from '@apollo/client';
import { Button, Checkbox, message, Space, TimePicker } from 'antd';
import dayjs, { Dayjs } from 'dayjs';

// Define your GraphQL mutation
const CREATE_WORKING_HOUR = gql`
  mutation WorkingHourCreate($input: workingHourCreateInput!) {
    workingHourCreate(input: $input) {
      id
      ownerId
      ownerType
      dayOfWeek
      startTime
      endTime
    }
  }
`;

const daysOfWeek = [
  { label: 'sunday', value: 0 },
  { label: 'monday', value: 1 },
  { label: 'tuesday', value: 2 },
  { label: 'wednesday', value: 3 },
  { label: 'thursday', value: 4 },
  { label: 'friday', value: 5 },
  { label: 'saturday', value: 6 },
];

interface DayTime {
  start: string | null;
  end: string | null;
}

const WorkingHourComponent: React.FC = () => {
  const [selectedDays, setSelectedDays] = useState<number[]>([]);
  const [timeRanges, setTimeRanges] = useState<Record<number, DayTime>>({});

  // Use the mutation
  const [createWorkingHour] = useMutation(CREATE_WORKING_HOUR);

  // Handle day selection
  const handleDayChange = (dayValue: number) => {
    setSelectedDays((prev) => {
      // Initialize timeRanges for the selected day if it's being added
      if (!prev.includes(dayValue)) {
        // Change prev variable of setTimeRanges
        // eslint-disable-next-line @typescript-eslint/no-shadow
        setTimeRanges((prev) => ({
          ...prev,
          [dayValue]: { start: '09:00', end: '18:00' }, // Set default times
        }));
      }
      return prev.includes(dayValue) ? prev.filter((day) => day !== dayValue) : [...prev, dayValue];
    });
  };

  // Handle time selection for start and end times
  const handleTimeChange = (day: number, type: 'start' | 'end') => (time: Dayjs) => {
    setTimeRanges((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [type]: time ? dayjs(time).format('HH:mm') : null,
      },
    }));
  };

  // Handle form submission
  const handleSubmit = async () => {
    const payload = selectedDays
      .map((day) => {
        // Convert the numeric day index to the corresponding day string
        const dayString = daysOfWeek[day].label.toLowerCase(); // Get the day name in lowercase

        return {
          ownerId: 'Z2lkOi8vc3RvcmUtcGF5L01lZXJjaGFudC8x', // Replace with the actual owner ID
          ownerType: 'Merchant::Store', // Adjust this value as necessary
          dayOfWeek: dayString, // Use the string day name
          startTime: timeRanges[day]?.start,
          endTime: timeRanges[day]?.end,
        };
      })
      .filter((item) => item.startTime && item.endTime); // Only include entries with start and end times

    // console.log('--payload--', payload);

    if (payload.length === 0) {
      message.error('Please select at least one day with valid times.');
      return;
    }

    try {
      // Call the mutation for each working hour entry
      for (const workingHourInput of payload) {
        await createWorkingHour({
          variables: {
            input: workingHourInput,
          },
        });
      }
      message.success('Working hours saved successfully');
    } catch (error) {
      console.error(error);
      message.error('Failed to save working hours');
    }
  };

  // @ts-ignore
  return (
    <div>
      <Space direction="vertical">
        <Checkbox value={[]} checked={true}>
          {' '}
          All day same
        </Checkbox>
        <Space>
          <TimePicker
            placeholder="Start Time"
            value={dayjs('09:00', 'HH:mm')}
            // value={timeRanges[value]?.start ? dayjs(timeRanges[value]?.start, 'HH:mm') : null}
            // onChange={handleTimeChange(value, 'start')}
            format="HH:mm"
          />
          <TimePicker
            placeholder="End Time"
            // value={timeRanges[value]?.end ? dayjs(timeRanges[value]?.end, 'HH:mm') : null}
            // onChange={handleTimeChange(value, 'end')}
            format="HH:mm"
          />
        </Space>
        {daysOfWeek.map(({ label, value }) => (
          <div key={value}>
            <Checkbox value={value} onChange={() => handleDayChange(value)} checked={selectedDays.includes(value)}>
              {label}
            </Checkbox>
            {selectedDays.includes(value) && (
              <Space>
                <TimePicker
                  placeholder="Start Time"
                  value={timeRanges[value]?.start ? dayjs(timeRanges[value]?.start, 'HH:mm') : null}
                  onChange={handleTimeChange(value, 'start')}
                  format="HH:mm"
                />
                <TimePicker
                  placeholder="End Time"
                  value={timeRanges[value]?.end ? dayjs(timeRanges[value]?.end, 'HH:mm') : null}
                  onChange={handleTimeChange(value, 'end')}
                  format="HH:mm"
                />
              </Space>
            )}
          </div>
        ))}
      </Space>
      <Button type="primary" onClick={handleSubmit}>
        Save Timeline
      </Button>
    </div>
  );
};

export default WorkingHourComponent;
