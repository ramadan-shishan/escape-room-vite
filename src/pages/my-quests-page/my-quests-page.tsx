import BookedQuestsGrid from '../../components/booked-quests-grid/booked-quests-grid';
import PageDecor from '../../components/page-decor/page-decor';
import { bookedQuests } from '../../mocks/quest-data';

const MyQuestsPage = (): React.ReactElement => (
  <main className="page-content decorated-page">
    <PageDecor
      webpSrcSet="img/content/maniac/maniac-bg-size-m.webp, img/content/maniac/maniac-bg-size-m@2x.webp 2x"
      imageSrc="img/content/maniac/maniac-bg-size-m.jpg"
      imageSrcSet="img/content/maniac/maniac-bg-size-m@2x.jpg 2x"
      width={1366}
      height={1959}
    />
    <div className="container">
      <div className="page-content__title-wrapper">
        <h1 className="title title--size-m page-content__title">
          Мои бронирования
        </h1>
      </div>
      <BookedQuestsGrid bookedQuestCards={bookedQuests} />
    </div>
  </main>
);

export default MyQuestsPage;
