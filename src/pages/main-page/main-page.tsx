import { ChangeEvent, useState } from 'react';
import QuestCardsGrid from '../../components/quest-cards-grid/quest-cards-grid';
import QuestFilters from '../../components/quest-filters/quest-filters';
import { quests } from '../../mocks/quest-data';
import {
  QuestType,
  QuestLevel,
  type QuestTypeValue,
  type QuestLevelValue,
} from '../../types/quest';

const MainPage = (): React.ReactElement => {
  const [selectedType, setSelectedType] = useState<QuestTypeValue>(
    QuestType.All,
  );
  const [selectedLevel, setSelectedLevel] = useState<QuestLevelValue>(
    QuestLevel.Any,
  );

  const handleTypeChange = (evt: ChangeEvent<HTMLInputElement>): void => {
    setSelectedType(evt.target.value as QuestTypeValue);
  };

  const handleLevelChange = (evt: ChangeEvent<HTMLInputElement>): void => {
    setSelectedLevel(evt.target.value as QuestLevelValue);
  };

  const filteredQuests = quests.filter((quest) => {
    const byType =
      selectedType === QuestType.All || quest.type === selectedType;
    const byLevel =
      selectedLevel === QuestLevel.Any || quest.level === selectedLevel;
    return byType && byLevel;
  });

  return (
    <main className="page-content">
      <div className="container">
        <div className="page-content__title-wrapper">
          <h1 className="subtitle page-content__subtitle">
            квесты в Санкт-Петербурге
          </h1>
          <h2 className="title title--size-m page-content__title">
            Выберите тематику
          </h2>
        </div>
        <div className="page-content__item">
          <QuestFilters
            selectedType={selectedType}
            selectedLevel={selectedLevel}
            onTypeChange={handleTypeChange}
            onLevelChange={handleLevelChange}
          />
        </div>
        <h2 className="title visually-hidden">Выберите квест</h2>
        <QuestCardsGrid
          questCards={filteredQuests}
          emptyMessage="По вашему запросу квестов не найдено."
        />
      </div>
    </main>
  );
};

export default MainPage;
