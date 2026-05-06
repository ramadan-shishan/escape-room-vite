type BookingTimeSlot = {
  time: string;
  isAvailable: boolean;
};

type BookingSlots = {
  today: BookingTimeSlot[];
  tomorrow: BookingTimeSlot[];
};

type BookingPlace = {
  id: string;
  address: string;
  coords: [number, number];
  slots: BookingSlots;
};

export { type BookingTimeSlot, type BookingSlots, type BookingPlace };
