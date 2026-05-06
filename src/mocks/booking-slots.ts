type BookingTimeSlot = {
  id: string;
  value: string;
  label: string;
  isAvailable: boolean;
  isDefault?: boolean;
};

type BookingDateSection = {
  title: string;
  slots: BookingTimeSlot[];
};

const bookingDateSections: BookingDateSection[] = [
  {
    title: 'Сегодня',
    slots: [
      { id: 'today9h45m', value: 'today9h45m', label: '9:45', isAvailable: true },
      {
        id: 'today15h00m',
        value: 'today15h00m',
        label: '15:00',
        isAvailable: true,
        isDefault: true,
      },
      {
        id: 'today17h30m',
        value: 'today17h30m',
        label: '17:30',
        isAvailable: true,
      },
      {
        id: 'today19h30m',
        value: 'today19h30m',
        label: '19:30',
        isAvailable: false,
      },
      {
        id: 'today21h30m',
        value: 'today21h30m',
        label: '21:30',
        isAvailable: true,
      },
    ],
  },
  {
    title: 'Завтра',
    slots: [
      {
        id: 'tomorrow11h00m',
        value: 'tomorrow11h00m',
        label: '11:00',
        isAvailable: true,
      },
      {
        id: 'tomorrow15h00m',
        value: 'tomorrow15h00m',
        label: '15:00',
        isAvailable: false,
      },
      {
        id: 'tomorrow17h30m',
        value: 'tomorrow17h30m',
        label: '17:30',
        isAvailable: false,
      },
      {
        id: 'tomorrow19h45m',
        value: 'tomorrow19h45m',
        label: '19:45',
        isAvailable: true,
      },
      {
        id: 'tomorrow21h30m',
        value: 'tomorrow21h30m',
        label: '21:30',
        isAvailable: true,
      },
    ],
  },
];

export { bookingDateSections, type BookingDateSection };
