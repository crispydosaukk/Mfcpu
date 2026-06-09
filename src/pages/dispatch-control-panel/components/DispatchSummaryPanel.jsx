import React from 'react';
import Icon from '../../../components/AppIcon';

const DispatchSummaryPanel = ({ stats }) => {
  const summaryCards = [
    {
      label: 'Pending Orders',
      value: stats?.pendingOrders,
      icon: 'Clock',
      color: 'bg-warning/10 text-warning',
      iconBg: 'bg-warning/20'
    },
    {
      label: 'Ready to Dispatch',
      value: stats?.readyOrders,
      icon: 'CheckCircle',
      color: 'bg-success/10 text-success',
      iconBg: 'bg-success/20'
    },
    {
      label: 'Dispatched Today',
      value: stats?.dispatchedToday,
      icon: 'Truck',
      color: 'bg-primary/10 text-primary',
      iconBg: 'bg-primary/20'
    },
    {
      label: 'Critical Expiry',
      value: stats?.criticalExpiry,
      icon: 'AlertTriangle',
      color: 'bg-error/10 text-error',
      iconBg: 'bg-error/20'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
      {summaryCards?.map((card, index) => (
        <div key={index} className={`${card?.color} rounded-lg p-4 md:p-6 border border-current/20`}>
          <div className="flex items-start justify-between mb-3">
            <div className={`w-10 h-10 md:w-12 md:h-12 rounded-md ${card?.iconBg} flex items-center justify-center`}>
              <Icon name={card?.icon} size={20} className="md:w-6 md:h-6" />
            </div>
          </div>
          <p className="text-2xl md:text-3xl font-heading font-bold mb-1">{card?.value}</p>
          <p className="text-xs md:text-sm font-medium opacity-80">{card?.label}</p>
        </div>
      ))}
    </div>
  );
};

export default DispatchSummaryPanel;