import type { BookingDateSection } from '../../mocks/booking-slots';

type BookingTimeSlotsProps = {
  dateSections: BookingDateSection[];
};

const BookingTimeSlots = ({
  dateSections,
}: BookingTimeSlotsProps): React.ReactElement => (
  <fieldset className="booking-form__section">
    <legend className="visually-hidden">Выбор даты и времени</legend>
    {dateSections.map((section) => (
      <fieldset className="booking-form__date-section" key={section.title}>
        <legend className="booking-form__date-title">{section.title}</legend>
        <div className="booking-form__date-inner-wrapper">
          {section.slots.map((slot) => (
            <label className="custom-radio booking-form__date" key={slot.id}>
              <input
                type="radio"
                id={slot.id}
                name="date"
                required
                value={slot.value}
                defaultChecked={slot.isDefault}
                disabled={!slot.isAvailable}
              />
              <span className="custom-radio__label">{slot.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
    ))}
  </fieldset>
);

export default BookingTimeSlots;
