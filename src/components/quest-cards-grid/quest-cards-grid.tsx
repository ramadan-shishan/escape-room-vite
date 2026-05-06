import QuestCard from '../quest-card/quest-card';
import { QuestLevelLabel, type Quest } from '../../types/quest';

type QuestCardsGridProps = {
  questCards: Quest[];
  emptyMessage: string;
};

const QuestCardsGrid = ({
  questCards,
  emptyMessage,
}: QuestCardsGridProps): React.ReactElement => (
  <div className="cards-grid">
    {questCards.length === 0 ? (
      <p className="page-content__empty">{emptyMessage}</p>
    ) : (
      questCards.map((quest) => (
        <QuestCard
          key={quest.id}
          id={quest.id}
          title={quest.title}
          levelLabel={QuestLevelLabel[quest.level]}
          peopleMin={quest.peopleMin}
          peopleMax={quest.peopleMax}
          imgSrc={quest.imgSrc}
          imgSrcSet={quest.imgSrcSet}
          imgWebp={quest.imgWebp}
          imgAlt={quest.imgAlt}
        />
      ))
    )}
  </div>
);

export default QuestCardsGrid;
