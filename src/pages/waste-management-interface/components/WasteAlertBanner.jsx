import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WasteAlertBanner = ({ alerts, onDismiss }) => {
  const getSeverityStyles = (severity) => {
    const styles = {
      critical: 'bg-destructive/10 border-destructive/30 text-destructive',
      warning: 'bg-warning/10 border-warning/30 text-warning',
      info: 'bg-primary/10 border-primary/30 text-primary'
    };
    return styles?.[severity] || styles?.info;
  };

  const getSeverityIcon = (severity) => {
    const icons = {
      critical: 'AlertCircle',
      warning: 'AlertTriangle',
      info: 'Info'
    };
    return icons?.[severity] || 'Info';
  };

  if (alerts?.length === 0) return null;

  return (
    <div className="space-y-3">
      {alerts?.map((alert) => (
        <div
          key={alert?.id}
          className={`p-4 rounded-lg border-2 ${getSeverityStyles(alert?.severity)}`}
        >
          <div className="flex items-start gap-3">
            <Icon 
              name={getSeverityIcon(alert?.severity)} 
              size={24} 
              className="flex-shrink-0 mt-0.5"
            />
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">
                {alert?.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-2">
                {alert?.message}
              </p>
              {alert?.amount && (
                <p className="text-sm font-semibold">
                  Amount: ${alert?.amount?.toFixed(2)}
                </p>
              )}
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDismiss(alert?.id)}
              className="flex-shrink-0"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WasteAlertBanner;