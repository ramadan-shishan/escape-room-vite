import { ChangeEvent } from 'react';
import QuestFilterItem from '../quest-filter-item/quest-filter-item';
import {
  questLevelOptions,
  questTypeOptions,
} from '../../mocks/quest-filter-options';
import { type QuestLevelValue, type QuestTypeValue } from '../../types/quest';

type QuestFiltersProps = {
  selectedType: QuestTypeValue;
  selectedLevel: QuestLevelValue;
  onTypeChange: (evt: ChangeEvent<HTMLInputElement>) => void;
  onLevelChange: (evt: ChangeEvent<HTMLInputElement>) => void;
};

const QuestFilters = ({
  selectedType,
  selectedLevel,
  onTypeChange,
  onLevelChange,
}: QuestFiltersProps): React.ReactElement => (
  <form className="filter" action="#" method="get">
    <fieldset className="filter__section">
      <legend className="visually-hidden">Тематика</legend>
      <ul className="filter__list">
        {questTypeOptions.map((option) => (
          <QuestFilterItem
            key={option.id}
            groupName="type"
            id={option.id}
            value={option.value}
            isChecked={selectedType === option.value}
            label={option.label}
            icon={{
              id: option.icon,
              width: option.iconWidth,
              height: option.iconHeight,
            }}
            onChange={onTypeChange}
          />
        ))}
      </ul>
    </fieldset>
    <fieldset className="filter__section">
      <legend className="visually-hidden">Сложность</legend>
      <ul className="filter__list">
        {questLevelOptions.map((option) => (
          <QuestFilterItem
            key={option.id}
            groupName="level"
            id={option.id}
            value={option.value}
            isChecked={selectedLevel === option.value}
            label={option.label}
            onChange={onLevelChange}
          />
        ))}
      </ul>
    </fieldset>
  </form>
);

export default QuestFilters;
