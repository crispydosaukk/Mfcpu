import React from 'react';
import Icon from '../../../components/AppIcon';

const StageFilterBar = ({ activeFilter, onFilterChange, stageCounts }) => {
  const filters = [
    { id: 'all', label: 'All Stages', icon: 'Layers', count: stageCounts?.all },
    { id: 'prep', label: 'Prep', icon: 'ChefHat', count: stageCounts?.prep },
    { id: 'cook', label: 'Cook', icon: 'Flame', count: stageCounts?.cook },
    { id: 'chill', label: 'Chill', icon: 'Snowflake', count: stageCounts?.chill },
    { id: 'pack', label: 'Pack', icon: 'Package', count: stageCounts?.pack }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-3 md:p-4">
      <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
        {filters?.map(filter => (
          <button
            key={filter?.id}
            onClick={() => onFilterChange(filter?.id)}
            className={`
              flex items-center gap-2 px-4 h-10 rounded-lg font-medium text-sm whitespace-nowrap
              transition-smooth flex-shrink-0
              ${activeFilter === filter?.id
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }
            `}
          >
            <Icon name={filter?.icon} size={18} />
            <span>{filter?.label}</span>
            <span className={`
              px-2 py-0.5 rounded-md text-xs font-bold
              ${activeFilter === filter?.id
                ? 'bg-primary-foreground/20 text-primary-foreground'
                : 'bg-background text-foreground'
              }
            `}>
              {filter?.count}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default StageFilterBar;