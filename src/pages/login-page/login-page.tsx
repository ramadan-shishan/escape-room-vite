import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm, SubmitHandler } from 'react-hook-form';
import type { AppDispatch } from '../../store';
import { AppRoute, AuthorizationStatus } from '../../const';
import { setUserAuthorizationStatus } from '../../store/user-process/user-process';

type LoginFormData = {
  email: string;
  password: string;
  userAgreement: boolean;
};

const LoginPage = (): React.ReactElement => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const location = useLocation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>();

  const from =
    (location.state as { from?: { pathname?: string } } | null)?.from
      ?.pathname ?? AppRoute.Main;

  const handleLoginFormSubmit: SubmitHandler<LoginFormData> = () => {
    dispatch(setUserAuthorizationStatus(AuthorizationStatus.Auth));
    navigate(from, { replace: true });
  };

  return (
    <main className="decorated-page login">
      <div className="decorated-page__decor" aria-hidden="true">
        <picture>
          <source
            type="image/webp"
            srcSet="img/content/maniac/maniac-size-m.webp, img/content/maniac/maniac-size-m@2x.webp 2x"
          />
          <img
            src="img/content/maniac/maniac-size-m.jpg"
            srcSet="img/content/maniac/maniac-size-m@2x.jpg 2x"
            width="1366"
            height="768"
            alt=""
          />
        </picture>
      </div>
      <div className="container container--size-l">
        <div className="login__form">
          <form
            className="login-form"
            onSubmit={(evt) => {
              void handleSubmit(handleLoginFormSubmit)(evt);
            }}
          >
            <div className="login-form__inner-wrapper">
              <h1 className="title title--size-s login-form__title">Вход</h1>
              <div className="login-form__inputs">
                <div className="custom-input login-form__input">
                  <label className="custom-input__label" htmlFor="email">
                    E&nbsp;&ndash;&nbsp;mail
                  </label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Адрес электронной почты"
                    {...register('email', {
                      required: 'Укажите email',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Введите корректный email',
                      },
                    })}
                  />
                </div>
                <div className="custom-input login-form__input">
                  <label className="custom-input__label" htmlFor="password">
                    Пароль
                  </label>
                  <input
                    type="password"
                    id="password"
                    placeholder="Пароль"
                    {...register('password', {
                      required: 'Укажите пароль',
                      minLength: { value: 3, message: 'Минимум 3 символа' },
                      maxLength: { value: 15, message: 'Максимум 15 символов' },
                      pattern: {
                        value: /^(?=.*[A-Za-zА-Яа-яЁё])(?=.*\d).{3,15}$/,
                        message:
                          'Пароль: 3-15 символов, минимум 1 буква и 1 цифра',
                      },
                    })}
                  />
                </div>
              </div>
              {(errors.email || errors.password || errors.userAgreement) && (
                <p className="login-form__error">
                  {errors.email?.message ||
                    errors.password?.message ||
                    errors.userAgreement?.message}
                </p>
              )}
              <button
                className="btn btn--accent btn--general login-form__submit"
                type="submit"
              >
                Войти
              </button>
            </div>
            <label className="custom-checkbox login-form__checkbox">
              <input
                type="checkbox"
                id="id-order-agreement"
                {...register('userAgreement', {
                  required: 'Нужно согласиться с условиями',
                })}
              />
              <span className="custom-checkbox__icon">
                <svg width="20" height="17" aria-hidden="true">
                  <use xlinkHref="#icon-tick"></use>
                </svg>
              </span>
              <span className="custom-checkbox__label">
                Я&nbsp;согласен с{' '}
                <a
                  className="link link--active-silver link--underlined"
                  href="#"
                >
                  правилами обработки персональных данных
                </a>
                &nbsp;и пользовательским соглашением
              </span>
            </label>
          </form>
        </div>
      </div>
    </main>
  );
};

export default LoginPage;
