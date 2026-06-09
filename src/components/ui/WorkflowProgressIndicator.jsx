import React from 'react';
import Icon from '../AppIcon';

const WorkflowProgressIndicator = ({ currentStage }) => {
  const workflowStages = [
    { id: 'planning', label: 'Planning', icon: 'Calendar', status: 'completed' },
    { id: 'materials', label: 'Materials', icon: 'Package', status: 'completed' },
    { id: 'production', label: 'Production', icon: 'Activity', status: 'active' },
    { id: 'quality', label: 'Quality', icon: 'CheckCircle', status: 'pending' },
    { id: 'stock', label: 'Stock', icon: 'Database', status: 'pending' },
    { id: 'dispatch', label: 'Dispatch', icon: 'Truck', status: 'pending' }
  ];

  const getStageStatus = (stageId) => {
    const currentIndex = workflowStages?.findIndex(s => s?.id === currentStage);
    const stageIndex = workflowStages?.findIndex(s => s?.id === stageId);
    
    if (stageIndex < currentIndex) return 'completed';
    if (stageIndex === currentIndex) return 'active';
    return 'pending';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground';
      case 'active':
        return 'bg-primary text-primary-foreground';
      case 'pending':
        return 'bg-muted text-muted-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-background border-t border-border">
      <div className="px-4 lg:px-6 py-3">
        <div className="flex items-center justify-between gap-2 overflow-x-auto">
          {workflowStages?.map((stage, index) => {
            const status = getStageStatus(stage?.id);
            const isActive = stage?.id === currentStage;
            
            return (
              <React.Fragment key={stage?.id}>
                <div className="flex flex-col items-center gap-1 min-w-[80px]">
                  <div
                    className={`
                      w-10 h-10 rounded-full flex items-center justify-center
                      transition-smooth ${getStatusColor(status)}
                      ${isActive ? 'ring-3 ring-ring ring-offset-2 ring-offset-background' : ''}
                    `}
                  >
                    <Icon 
                      name={status === 'completed' ? 'Check' : stage?.icon} 
                      size={20} 
                    />
                  </div>
                  <span className={`
                    text-xs font-caption font-medium text-center
                    ${isActive ? 'text-foreground' : 'text-muted-foreground'}
                  `}>
                    {stage?.label}
                  </span>
                </div>
                {index < workflowStages?.length - 1 && (
                  <div className="flex-1 h-0.5 bg-border min-w-[24px] max-w-[80px] hidden sm:block">
                    <div 
                      className={`
                        h-full transition-smooth
                        ${status === 'completed' ? 'bg-success' : 'bg-transparent'}
                      `}
                    />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default WorkflowProgressIndicator;