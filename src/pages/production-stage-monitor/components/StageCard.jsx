import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StageCard = ({ batch, onCompleteStage, onRecordIssue, onUpdateTemperature, onAssignStaff }) => {
  const getStageIcon = (stage) => {
    const icons = {
      prep: 'ChefHat',
      cook: 'Flame',
      chill: 'Snowflake',
      pack: 'Package'
    };
    return icons?.[stage] || 'Circle';
  };

  const getStageColor = (stage) => {
    const colors = {
      prep: 'bg-primary/10 text-primary border-primary/20',
      cook: 'bg-warning/10 text-warning border-warning/20',
      chill: 'bg-secondary/10 text-secondary border-secondary/20',
      pack: 'bg-success/10 text-success border-success/20'
    };
    return colors?.[stage] || 'bg-muted text-muted-foreground border-border';
  };

  const getComplianceStatus = (temp, stage) => {
    if (!temp) return 'pending';
    
    const ranges = {
      cook: { min: 165, max: 212, unit: '°F' },
      chill: { min: 32, max: 40, unit: '°F' }
    };

    if (!ranges?.[stage]) return 'compliant';

    const tempValue = parseFloat(temp);
    if (tempValue >= ranges?.[stage]?.min && tempValue <= ranges?.[stage]?.max) {
      return 'compliant';
    }
    return 'violation';
  };

  const getComplianceColor = (status) => {
    const colors = {
      compliant: 'bg-success text-success-foreground',
      violation: 'bg-error text-error-foreground',
      pending: 'bg-warning text-warning-foreground'
    };
    return colors?.[status] || 'bg-muted text-muted-foreground';
  };

  const formatElapsedTime = (startTime) => {
    const start = new Date(startTime);
    const now = new Date('2026-01-18T20:32:03');
    const diffMinutes = Math.floor((now - start) / 60000);
    
    const hours = Math.floor(diffMinutes / 60);
    const minutes = diffMinutes % 60;
    
    return `${hours}h ${minutes}m`;
  };

  const complianceStatus = getComplianceStatus(batch?.currentTemperature, batch?.currentStage);

  return (
    <div className={`
      bg-card border-2 rounded-lg p-4 md:p-6 transition-smooth
      ${getStageColor(batch?.currentStage)}
    `}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <div className={`
            w-12 h-12 md:w-14 md:h-14 rounded-lg flex items-center justify-center flex-shrink-0
            ${getStageColor(batch?.currentStage)}
          `}>
            <Icon name={getStageIcon(batch?.currentStage)} size={24} />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="font-mono text-sm md:text-base font-semibold text-foreground">
                {batch?.batchId}
              </span>
              <span className={`
                px-2 py-0.5 rounded-md text-xs font-medium capitalize
                ${getComplianceColor(complianceStatus)}
              `}>
                {complianceStatus}
              </span>
            </div>
            <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-1">
              {batch?.productName}
            </h3>
            <p className="text-sm text-muted-foreground">
              {batch?.quantity} • Stage: {batch?.currentStage?.toUpperCase()}
            </p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4 mb-4">
        <div className="bg-background rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-xs md:text-sm font-medium text-muted-foreground">Elapsed Time</span>
          </div>
          <p className="text-xl md:text-2xl font-mono font-bold text-foreground">
            {formatElapsedTime(batch?.stageStartTime)}
          </p>
        </div>

        <div className="bg-background rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="Thermometer" size={16} className="text-muted-foreground" />
            <span className="text-xs md:text-sm font-medium text-muted-foreground">Temperature</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              value={batch?.currentTemperature || ''}
              onChange={(e) => onUpdateTemperature(batch?.batchId, e?.target?.value)}
              placeholder="Enter temp"
              className="w-20 md:w-24 px-2 py-1 text-lg md:text-xl font-mono font-bold bg-transparent border-b-2 border-border focus:border-primary outline-none text-foreground"
            />
            <span className="text-lg md:text-xl font-mono font-bold text-foreground">°F</span>
          </div>
        </div>

        <div className="bg-background rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="User" size={16} className="text-muted-foreground" />
            <span className="text-xs md:text-sm font-medium text-muted-foreground">Assigned Staff</span>
          </div>
          <select
            value={batch?.assignedStaff}
            onChange={(e) => onAssignStaff(batch?.batchId, e?.target?.value)}
            className="w-full px-2 py-1 text-sm md:text-base font-medium bg-transparent border-b-2 border-border focus:border-primary outline-none text-foreground"
          >
            <option value="John Martinez">John Martinez</option>
            <option value="Maria Garcia">Maria Garcia</option>
            <option value="David Chen">David Chen</option>
            <option value="Sarah Johnson">Sarah Johnson</option>
            <option value="Ahmed Hassan">Ahmed Hassan</option>
          </select>
        </div>

        <div className="bg-background rounded-lg p-3 md:p-4">
          <div className="flex items-center gap-2 mb-2">
            <Icon name="MapPin" size={16} className="text-muted-foreground" />
            <span className="text-xs md:text-sm font-medium text-muted-foreground">Station</span>
          </div>
          <p className="text-base md:text-lg font-semibold text-foreground">
            {batch?.station}
          </p>
        </div>
      </div>
      {complianceStatus === 'violation' && (
        <div className="bg-error/10 border-2 border-error rounded-lg p-3 md:p-4 mb-4">
          <div className="flex items-start gap-3">
            <Icon name="AlertTriangle" size={20} className="text-error flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="font-semibold text-error mb-1">Temperature Violation</h4>
              <p className="text-sm text-error/80">
                Current temperature is outside acceptable range. Immediate corrective action required.
              </p>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col sm:flex-row gap-2 md:gap-3">
        <Button
          variant="default"
          fullWidth
          iconName="CheckCircle"
          iconPosition="left"
          onClick={() => onCompleteStage(batch?.batchId)}
          disabled={complianceStatus === 'violation' || !batch?.currentTemperature}
          className="touch-target"
        >
          Complete Stage
        </Button>
        
        <Button
          variant="outline"
          fullWidth
          iconName="AlertCircle"
          iconPosition="left"
          onClick={() => onRecordIssue(batch?.batchId)}
          className="touch-target"
        >
          Record Issue
        </Button>
      </div>
    </div>
  );
};

export default StageCard;