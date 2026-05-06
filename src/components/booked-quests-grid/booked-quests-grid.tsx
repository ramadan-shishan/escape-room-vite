import QuestCard from '../quest-card/quest-card';
import { QuestLevelLabel } from '../../types/quest';
import type { BookedQuestData } from '../../mocks/quest-data';

type BookedQuestsGridProps = {
  bookedQuestCards: BookedQuestData[];
};

const BookedQuestsGrid = ({
  bookedQuestCards,
}: BookedQuestsGridProps): React.ReactElement => (
  <div className="cards-grid">
    {bookedQuestCards.map((quest) => (
      <QuestCard
        key={quest.bookingId}
        id={quest.id}
        title={quest.title}
        levelLabel={QuestLevelLabel[quest.level]}
        peopleMin={quest.peopleMin}
        peopleMax={quest.peopleMax}
        imgSrc={quest.imgSrc}
        imgSrcSet={quest.imgSrcSet}
        imgWebp={quest.imgWebp}
        imgAlt={quest.imgAlt}
        bookingInfo={quest.bookingInfo}
        showCancelButton
      />
    ))}
  </div>
);

export default BookedQuestsGrid;
