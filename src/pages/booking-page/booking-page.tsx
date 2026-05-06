import PageDecor from '../../components/page-decor/page-decor';
import BookingTimeSlots from '../../components/booking-time-slots/booking-time-slots';
import { bookingDateSections } from '../../mocks/booking-slots';

const BookingPage = (): React.ReactElement => (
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
          Маньяк
        </p>
      </div>
      <div className="page-content__item">
        <div className="booking-map">
          <div className="map">
            <div className="map__container"></div>
          </div>
          <p className="booking-map__address">
            Вы&nbsp;выбрали: наб. реки Карповки&nbsp;5, лит&nbsp;П, м.
            Петроградская
          </p>
        </div>
      </div>
      <form
        className="booking-form"
        action="https://echo.htmlacademy.ru/"
        method="post"
      >
        <BookingTimeSlots dateSections={bookingDateSections} />
        <fieldset className="booking-form__section">
          <legend className="visually-hidden">Контактная информация</legend>
          <div className="custom-input booking-form__input">
            <label className="custom-input__label" htmlFor="name">
              Ваше имя
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Имя"
              required
              pattern="[А-Яа-яЁёA-Za-z'- ]{1,}"
            />
          </div>
          <div className="custom-input booking-form__input">
            <label className="custom-input__label" htmlFor="tel">
              Контактный телефон
            </label>
            <input
              type="tel"
              id="tel"
              name="tel"
              placeholder="Телефон"
              required
              pattern="[0-9]{10,}"
            />
          </div>
          <div className="custom-input booking-form__input">
            <label className="custom-input__label" htmlFor="person">
              Количество участников
            </label>
            <input
              type="number"
              id="person"
              name="person"
              placeholder="Количество участников"
              required
            />
          </div>
          <label className="custom-checkbox booking-form__checkbox booking-form__checkbox--children">
            <input type="checkbox" id="children" name="children" checked />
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
            name="user-agreement"
            required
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
    </div>
  </main>
);

export default BookingPage;
