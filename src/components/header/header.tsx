import { Link, NavLink } from 'react-router-dom';
import { AppRoute, AuthorizationStatus } from '../../const';

type HeaderProps = {
  authorizationStatus: AuthorizationStatus;
  onLogout?: () => void;
};

const Header = ({
  authorizationStatus,
  onLogout,
}: HeaderProps): React.ReactElement => {
  const getNavLinkClassName = ({ isActive }: { isActive: boolean }): string =>
    isActive ? 'link active' : 'link';

  return (
    <header className="header">
      <div className="container container--size-l">
        <span className="logo header__logo">Escape Room</span>

        <nav className="main-nav header__main-nav">
          <ul className="main-nav__list">
            <li className="main-nav__item">
              <NavLink className={getNavLinkClassName} to={AppRoute.Main}>
                Квесты
              </NavLink>
            </li>
            <li className="main-nav__item">
              <NavLink className={getNavLinkClassName} to={AppRoute.Contacts}>
                Контакты
              </NavLink>
            </li>
            {authorizationStatus === AuthorizationStatus.Auth && (
              <li className="main-nav__item">
                <NavLink className={getNavLinkClassName} to={AppRoute.MyQuests}>
                  Мои бронирования
                </NavLink>
              </li>
            )}
          </ul>
        </nav>

        <div className="header__side-nav">
          {authorizationStatus === AuthorizationStatus.Auth ? (
            <button
              className="btn btn--accent header__side-item"
              type="button"
              onClick={onLogout}
            >
              Выйти
            </button>
          ) : (
            <Link
              className="btn btn--accent header__side-item"
              to={AppRoute.Login}
            >
              Вход
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
