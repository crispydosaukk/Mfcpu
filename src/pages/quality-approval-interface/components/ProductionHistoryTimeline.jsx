import React from 'react';
import Icon from '../../../components/AppIcon';

const ProductionHistoryTimeline = ({ stages }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getStageIcon = (stageName) => {
    const icons = {
      'Material Issue': 'Package',
      'Preparation': 'ChefHat',
      'Cooking': 'Flame',
      'Chilling': 'Snowflake',
      'Packing': 'Box',
      'Quality Check': 'CheckCircle'
    };
    return icons?.[stageName] || 'Circle';
  };

  const getStageColor = (status) => {
    const colors = {
      'completed': 'bg-success text-success-foreground',
      'in_progress': 'bg-primary text-primary-foreground',
      'pending': 'bg-muted text-muted-foreground',
      'issue': 'bg-error text-error-foreground'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4 md:mb-6 flex items-center gap-2">
        <Icon name="Activity" size={24} />
        Production History
      </h3>
      <div className="space-y-4 md:space-y-6">
        {stages?.map((stage, index) => (
          <div key={index} className="relative">
            {index < stages?.length - 1 && (
              <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-border hidden sm:block" />
            )}
            
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getStageColor(stage?.status)}`}>
                <Icon name={getStageIcon(stage?.stageName)} size={20} />
              </div>

              <div className="flex-1 bg-background border border-border rounded-lg p-3 md:p-4">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h4 className="text-base md:text-lg font-semibold text-foreground mb-1">
                      {stage?.stageName}
                    </h4>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      {formatTime(stage?.startTime)} - {formatTime(stage?.endTime)}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-md text-xs font-medium ${getStageColor(stage?.status)} self-start`}>
                    {stage?.status?.replace('_', ' ')?.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Icon name="User" size={16} className="text-muted-foreground" />
                    <span className="text-muted-foreground">Staff:</span>
                    <span className="text-foreground font-medium">{stage?.assignedStaff}</span>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    <Icon name="Clock" size={16} className="text-muted-foreground" />
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="text-foreground font-medium">{stage?.duration}</span>
                  </div>

                  {stage?.temperature && (
                    <div className="flex items-center gap-2 text-sm">
                      <Icon name="Thermometer" size={16} className="text-muted-foreground" />
                      <span className="text-muted-foreground">Temperature:</span>
                      <span className="text-foreground font-medium">{stage?.temperature}</span>
                    </div>
                  )}

                  {stage?.notes && (
                    <div className="col-span-1 md:col-span-2 flex items-start gap-2 text-sm">
                      <Icon name="FileText" size={16} className="text-muted-foreground mt-0.5" />
                      <span className="text-muted-foreground">Notes:</span>
                      <span className="text-foreground">{stage?.notes}</span>
                    </div>
                  )}
                </div>

                {stage?.issues && stage?.issues?.length > 0 && (
                  <div className="mt-3 p-3 bg-error/10 border border-error/20 rounded-md">
                    <p className="text-sm font-medium text-error mb-2 flex items-center gap-2">
                      <Icon name="AlertTriangle" size={16} />
                      Issues Recorded
                    </p>
                    <ul className="space-y-1">
                      {stage?.issues?.map((issue, idx) => (
                        <li key={idx} className="text-sm text-foreground flex items-start gap-2">
                          <span className="text-error">•</span>
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductionHistoryTimeline;