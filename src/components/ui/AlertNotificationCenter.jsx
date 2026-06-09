import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const AlertNotificationCenter = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'critical',
      title: 'Temperature Violation',
      message: 'Cold storage unit #3 temperature exceeded 4°C threshold',
      timestamp: '2026-01-18T20:15:00',
      stage: 'stock',
      acknowledged: false
    },
    {
      id: 2,
      type: 'warning',
      title: 'FEFO Compliance Alert',
      message: 'Batch #CK-2401-089 expires in 2 hours - prioritize dispatch',
      timestamp: '2026-01-18T19:45:00',
      stage: 'dispatch',
      acknowledged: false
    },
    {
      id: 3,
      type: 'info',
      title: 'Production Delay',
      message: 'Prep station 2 running 15 minutes behind schedule',
      timestamp: '2026-01-18T19:30:00',
      stage: 'production',
      acknowledged: false
    }
  ]);

  const unacknowledgedCount = alerts?.filter(a => !a?.acknowledged)?.length;

  const getAlertIcon = (type) => {
    switch (type) {
      case 'critical':
        return 'AlertTriangle';
      case 'warning':
        return 'AlertCircle';
      case 'info':
        return 'Info';
      default:
        return 'Bell';
    }
  };

  const getAlertColor = (type) => {
    switch (type) {
      case 'critical':
        return 'bg-error text-error-foreground';
      case 'warning':
        return 'bg-warning text-warning-foreground';
      case 'info':
        return 'bg-primary text-primary-foreground';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const acknowledgeAlert = (alertId) => {
    setAlerts(alerts?.map(alert => 
      alert?.id === alertId ? { ...alert, acknowledged: true } : alert
    ));
  };

  const acknowledgeAll = () => {
    setAlerts(alerts?.map(alert => ({ ...alert, acknowledged: true })));
  };

  const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMinutes = Math.floor((now - date) / 60000);
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return date?.toLocaleDateString();
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="touch-target relative flex items-center justify-center w-10 h-10 rounded-md bg-muted text-foreground hover:bg-muted/80 transition-smooth"
        aria-label="Open notifications"
      >
        <Icon name="Bell" size={20} />
        {unacknowledgedCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-error text-error-foreground text-xs font-bold rounded-full flex items-center justify-center">
            {unacknowledgedCount}
          </span>
        )}
      </button>
      {isOpen && (
        <>
          <div 
            className="fixed inset-0 z-50" 
            onClick={() => setIsOpen(false)}
          />
          
          <div className="absolute right-0 top-12 w-96 max-w-[calc(100vw-2rem)] bg-card border border-border rounded-lg shadow-xl z-50 overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h3 className="text-lg font-heading font-semibold text-foreground">
                Notifications
              </h3>
              {unacknowledgedCount > 0 && (
                <button
                  onClick={acknowledgeAll}
                  className="text-sm text-primary hover:text-primary/80 font-medium transition-smooth"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="max-h-[480px] overflow-y-auto">
              {alerts?.length === 0 ? (
                <div className="p-8 text-center">
                  <Icon name="CheckCircle" size={48} className="mx-auto mb-3 text-muted-foreground" />
                  <p className="text-muted-foreground">No notifications</p>
                </div>
              ) : (
                <div className="divide-y divide-border">
                  {alerts?.map((alert) => (
                    <div
                      key={alert?.id}
                      className={`
                        p-4 transition-smooth
                        ${alert?.acknowledged ? 'opacity-50' : 'hover:bg-muted/50'}
                      `}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`
                          w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0
                          ${getAlertColor(alert?.type)}
                        `}>
                          <Icon name={getAlertIcon(alert?.type)} size={16} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h4 className="font-medium text-foreground text-sm">
                              {alert?.title}
                            </h4>
                            {!alert?.acknowledged && (
                              <button
                                onClick={() => acknowledgeAlert(alert?.id)}
                                className="text-primary hover:text-primary/80 transition-smooth"
                                aria-label="Acknowledge alert"
                              >
                                <Icon name="Check" size={16} />
                              </button>
                            )}
                          </div>
                          
                          <p className="text-sm text-muted-foreground mb-2">
                            {alert?.message}
                          </p>
                          
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Icon name="Clock" size={12} />
                              {formatTimestamp(alert?.timestamp)}
                            </span>
                            <span className="flex items-center gap-1 capitalize">
                              <Icon name="Tag" size={12} />
                              {alert?.stage}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AlertNotificationCenter;