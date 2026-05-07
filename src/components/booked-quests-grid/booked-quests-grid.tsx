import QuestCard from '../quest-card/quest-card';
import { QuestLevelLabel } from '../../types/quest';
import type { ReservedQuest } from '../../types/reservation';

type BookedQuestsGridProps = {
  bookedQuestCards: ReservedQuest[];
  onCancelClick: (reservationId: string) => void;
};

const BookedQuestsGrid = ({
  bookedQuestCards,
  onCancelClick,
}: BookedQuestsGridProps): React.ReactElement => (
  <div className="cards-grid">
    {bookedQuestCards.map((quest) => (
      <QuestCard
        key={quest.reservationId}
        id={quest.id}
        title={quest.title}
        levelLabel={QuestLevelLabel[quest.level]}
        peopleMin={quest.peopleMin}
        peopleMax={quest.peopleMax}
        peopleCount={quest.peopleCount}
        imgSrc={quest.imgSrc}
        imgSrcSet={quest.imgSrcSet}
        imgWebp={quest.imgWebp}
        imgAlt={quest.imgAlt}
        reservationId={quest.reservationId}
        bookingInfo={`${quest.reservationDate === 'today' ? 'сегодня' : 'завтра'}, ${quest.reservationTime}. ${quest.reservationAddress}`}
        showCancelButton
        onCancelClick={onCancelClick}
      />
    ))}
  </div>
);

export default BookedQuestsGrid;
