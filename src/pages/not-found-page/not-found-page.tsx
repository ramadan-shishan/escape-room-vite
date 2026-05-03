import { Link } from 'react-router-dom';
import { AppRoute } from '../../const';

const NotFoundPage = (): React.ReactElement => (
  <main className="decorated-page not-found">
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
      <div
        className="not-found__content"
        style={{ textAlign: 'center', paddingTop: '100px' }}
      >
        <h1 className="title title--size-m page-content__title">404</h1>
        <h2 className="subtitle page-content__subtitle">
          Упс... Страница не найдена
        </h2>
        <p style={{ color: '#e6e6e6', marginBottom: '32px' }}>
          Кажется, этот квест еще не построили или вы пошли по ложному следу.
        </p>
        <Link className="btn btn--accent btn--general" to={AppRoute.Main}>
          Вернуться на главную
        </Link>
      </div>
    </div>
  </main>
);

export default NotFoundPage;
