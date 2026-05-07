import { useEffect, useState, type FocusEvent, type FormEvent } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { useNavigate, useParams } from 'react-router-dom';
import { AppRoute } from '../../const';
import Map, { type MapPoint } from '../../components/map/map';
import PageDecor from '../../components/page-decor/page-decor';
import BookingTimeSlots from '../../components/booking-time-slots/booking-time-slots';
import type { AppDispatch } from '../../store';
import {
  createQuestBooking,
  fetchQuestBookingById,
  fetchQuestById,
  type BookingDate,
} from '../../store/api-actions';
import {
  getBookingDataLoadingStatus,
  getBookingPlaces,
  getHasBookingDataErrorStatus,
} from '../../store/booking-process/selectors/selectors';
import { getCurrentQuest } from '../../store/quest-process/selectors/selectors';

type BookingFormData = {
  date: string;
  name: string;
  tel: string;
  person: number;
  children: boolean;
  userAgreement: boolean;
};

const getPhoneDigits = (value: string): string => value.replace(/\D/g, '');

const normalizePhone = (value: string): string | null => {
  let digits = getPhoneDigits(value);

  if (digits.length === 11 && digits.startsWith('8')) {
    digits = `7${digits.slice(1)}`;
  }

  if (digits.length === 10) {
    digits = `7${digits}`;
  }

  if (digits.length !== 11 || !digits.startsWith('7')) {
    return null;
  }

  return `+7 (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 9)}-${digits.slice(9, 11)}`;
};

const BookingPage = (): React.ReactElement => {
  const { id = '' } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const currentQuest = useSelector(getCurrentQuest);
  const places = useSelector(getBookingPlaces);
  const isBookingDataLoading = useSelector(getBookingDataLoadingStatus);
  const hasBookingDataError = useSelector(getHasBookingDataErrorStatus);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [bookingSubmitError, setBookingSubmitError] = useState<string | null>(
    null,
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<BookingFormData>({
    defaultValues: {
      children: true,
    },
  });

  useEffect(() => {
    if (id) {
      void dispatch(fetchQuestById(id));
      void dispatch(fetchQuestBookingById(id));
    }
  }, [dispatch, id]);

  useEffect(() => {
    if (places.length > 0 && !selectedPlaceId) {
      setSelectedPlaceId(places[0].id);
    }
  }, [places, selectedPlaceId]);

  const selectedPlace =
    places.find((place) => place.id === selectedPlaceId) ?? null;
  const mapPoints: MapPoint[] = places.map((place) => ({
    id: place.id,
    coords: place.coords,
  }));
  const mapCenter =
    selectedPlace?.coords ?? places[0]?.coords ?? [59.968322, 30.317359];

  const dateSections = selectedPlace
    ? (() => {
      let hasDefaultSlot = false;
      return [
        {
          key: 'today',
          title: 'Сегодня' as const,
          slots: selectedPlace.slots.today,
        },
        {
          key: 'tomorrow',
          title: 'Завтра' as const,
          slots: selectedPlace.slots.tomorrow,
        },
      ].map((section) => ({
        title: section.title,
        slots: section.slots.map((slot) => {
          const isDefault = !hasDefaultSlot && slot.isAvailable;
          if (isDefault) {
            hasDefaultSlot = true;
          }

          return {
            id: `${section.key}-${slot.time}-${selectedPlace.id}`,
            value: `${section.key}-${slot.time}`,
            label: slot.time,
            isAvailable: slot.isAvailable,
            isDefault,
          };
        }),
      }));
    })()
    : [];

  const handleBookingFormSubmit: SubmitHandler<BookingFormData> = async (
    formData,
  ) => {
    if (!selectedPlace || !id) {
      return;
    }

    const [rawDate, rawTime] = formData.date.split('-');
    const date: BookingDate = rawDate === 'tomorrow' ? 'tomorrow' : 'today';
    const normalizedPhone = normalizePhone(formData.tel);

    if (!normalizedPhone) {
      setBookingSubmitError('Введите корректный телефон');
      return;
    }

    setBookingSubmitError(null);

    try {
      await dispatch(
        createQuestBooking({
          questId: id,
          placeId: selectedPlace.id,
          date,
          time: rawTime,
          contactPerson: formData.name,
          phone: normalizedPhone,
          withChildren: Boolean(formData.children),
          peopleCount: formData.person,
        }),
      ).unwrap();
      navigate(AppRoute.MyQuests);
    } catch {
      setBookingSubmitError(
        'Не удалось отправить бронирование. Проверьте данные и попробуйте снова.',
      );
    }
  };

  const handleMapMarkerClick = (placeId: string): void => {
    setSelectedPlaceId(placeId);
  };

  const handleBookingPageFormSubmit = (
    event: FormEvent<HTMLFormElement>,
  ): void => {
    void handleSubmit(handleBookingFormSubmit)(event);
  };

  const dateInputRegistration = register('date', {
    required: 'Выберите дату и время бронирования',
  });
  const telInputRegistration = register('tel', {
    required: 'Введите телефон',
    validate: (value) => {
      const normalizedValue = normalizePhone(value);
      return (
        normalizedValue !== null ||
        'Телефон: +7 (000) 000-00-00, +7(000)000-00-00 или 89990000000'
      );
    },
  });

  const handleTelInputBlur = (event: FocusEvent<HTMLInputElement>): void => {
    telInputRegistration.onBlur(event);
    const normalizedValue = normalizePhone(event.currentTarget.value);
    if (normalizedValue) {
      setValue('tel', normalizedValue, {
        shouldValidate: true,
      });
    }
  };

  return (
    <main className="page-content decorated-page">
      <PageDecor
        webpSrcSet="img/content/maniac/maniac-bg-size-m.webp, img/content/maniac/maniac-bg-size-m@2x.webp 2x"
        imageSrc="img/content/maniac/maniac-bg-size-m.jpg"
        imageSrcSet="img/content/maniac/maniac-bg-size-m@2x.jpg 2x"
        width={1366}
        height={1959}
      />
      <div className="container container--size-s">
        <div className="page-content__title-wrapper">
          <h1 className="subtitle subtitle--size-l page-content__subtitle">
            Бронирование квеста
          </h1>
          <p className="title title--size-m title--uppercase page-content__title">
            {currentQuest?.title ?? 'Загрузка...'}
          </p>
        </div>
        <div className="page-content__item">
          <div className="booking-map">
            <div className="map">
              <Map
                center={mapCenter}
                points={mapPoints}
                zoom={16}
                activePointId={selectedPlaceId ?? undefined}
                onMarkerClick={handleMapMarkerClick}
              />
            </div>
            <p className="booking-map__address">
              {selectedPlace
                ? `Вы выбрали: ${selectedPlace.address}`
                : 'Выберите доступную локацию для бронирования'}
            </p>
          </div>
        </div>
        {isBookingDataLoading && (
          <p className="page-content__empty">Загрузка бронирования...</p>
        )}
        {hasBookingDataError && (
          <p className="page-content__empty">
            Не удалось загрузить доступные слоты. Попробуйте обновить страницу.
          </p>
        )}
        {!isBookingDataLoading && !hasBookingDataError && selectedPlace && (
          <form className="booking-form" onSubmit={handleBookingPageFormSubmit}>
            <BookingTimeSlots
              dateSections={dateSections}
              dateInputRegistration={dateInputRegistration}
            />
            <fieldset className="booking-form__section">
              <legend className="visually-hidden">Контактная информация</legend>
              <div className="custom-input booking-form__input">
                <label className="custom-input__label" htmlFor="name">
                  Ваше имя
                </label>
                <input
                  type="text"
                  id="name"
                  placeholder="Имя"
                  {...register('name', {
                    required: 'Введите имя',
                    minLength: {
                      value: 1,
                      message: 'Имя должно быть от 1 до 15 символов',
                    },
                    maxLength: {
                      value: 15,
                      message: 'Имя должно быть от 1 до 15 символов',
                    },
                  })}
                />
              </div>
              <div className="custom-input booking-form__input">
                <label className="custom-input__label" htmlFor="tel">
                  Контактный телефон
                </label>
                <input
                  type="tel"
                  id="tel"
                  placeholder="+7 (000) 000-00-00"
                  inputMode="tel"
                  {...telInputRegistration}
                  onBlur={handleTelInputBlur}
                />
              </div>
              <div className="custom-input booking-form__input">
                <label className="custom-input__label" htmlFor="person">
                  Количество участников
                </label>
                <input
                  type="number"
                  id="person"
                  placeholder="Количество участников"
                  {...register('person', {
                    required: 'Введите количество участников',
                    valueAsNumber: true,
                    min: {
                      value: currentQuest?.peopleMin ?? 1,
                      message: `Минимум участников: ${currentQuest?.peopleMin ?? 1}`,
                    },
                    max: {
                      value: currentQuest?.peopleMax ?? 10,
                      message: `Максимум участников: ${currentQuest?.peopleMax ?? 10}`,
                    },
                  })}
                />
              </div>
              <label className="custom-checkbox booking-form__checkbox booking-form__checkbox--children">
                <input type="checkbox" id="children" {...register('children')} />
                <span className="custom-checkbox__icon">
                  <svg width="20" height="17" aria-hidden="true">
                    <use xlinkHref="#icon-tick"></use>
                  </svg>
                </span>
                <span className="custom-checkbox__label">
                  Со&nbsp;мной будут дети
                </span>
              </label>
            </fieldset>
            {(errors.date ||
              errors.name ||
              errors.tel ||
              errors.person ||
              errors.userAgreement ||
              bookingSubmitError) && (
              <p className="page-content__empty">
                {errors.date?.message ||
                  errors.name?.message ||
                  errors.tel?.message ||
                  errors.person?.message ||
                  errors.userAgreement?.message ||
                  bookingSubmitError}
              </p>
            )}
            <button
              className="btn btn--accent btn--cta booking-form__submit"
              type="submit"
            >
              Забронировать
            </button>
            <label className="custom-checkbox booking-form__checkbox booking-form__checkbox--agreement">
              <input
                type="checkbox"
                id="id-order-agreement"
                {...register('userAgreement', {
                  required: 'Подтвердите согласие с правилами',
                })}
              />
              <span className="custom-checkbox__icon">
                <svg width="20" height="17" aria-hidden="true">
                  <use xlinkHref="#icon-tick"></use>
                </svg>
              </span>
              <span className="custom-checkbox__label">
                Я&nbsp;согласен с{' '}
                <a className="link link--active-silver link--underlined" href="#">
                  правилами обработки персональных данных
                </a>
                &nbsp;и пользовательским соглашением
              </span>
            </label>
          </form>
        )}
      </div>
    </main>
  );
};

export default BookingPage;
