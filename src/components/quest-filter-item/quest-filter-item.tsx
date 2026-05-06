import { ChangeEvent } from 'react';

type FilterIconProps = {
  id: string;
  width: number;
  height: number;
};

type QuestFilterItemProps = {
  groupName: string;
  id: string;
  value: string;
  isChecked: boolean;
  label: string;
  icon?: FilterIconProps;
  onChange: (evt: ChangeEvent<HTMLInputElement>) => void;
};

const QuestFilterItem = ({
  groupName,
  id,
  value,
  isChecked,
  label,
  icon,
  onChange,
}: QuestFilterItemProps): React.ReactElement => (
  <li className="filter__item">
    <input
      type="radio"
      name={groupName}
      id={id}
      value={value}
      checked={isChecked}
      onChange={onChange}
    />
    <label className="filter__label" htmlFor={id}>
      {icon && (
        <svg
          className="filter__icon"
          width={icon.width}
          height={icon.height}
          aria-hidden="true"
        >
          <use xlinkHref={icon.id}></use>
        </svg>
      )}
      <span className="filter__label-text">{label}</span>
    </label>
  </li>
);

export default QuestFilterItem;
