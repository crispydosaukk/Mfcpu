import React from 'react';
import Icon from '../../../components/AppIcon';

const TemperatureLogsTable = ({ logs }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date?.toLocaleString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const getComplianceStatus = (isCompliant) => {
    return isCompliant 
      ? { color: 'text-success', icon: 'CheckCircle', label: 'Compliant' }
      : { color: 'text-error', icon: 'XCircle', label: 'Non-Compliant' };
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4 md:mb-6 flex items-center gap-2">
        <Icon name="Thermometer" size={24} />
        Temperature Monitoring Logs
      </h3>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">
                Timestamp
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">
                Stage
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">
                Temperature
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">
                Required Range
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">
                Status
              </th>
              <th className="text-left py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-muted-foreground">
                Recorded By
              </th>
            </tr>
          </thead>
          <tbody>
            {logs?.map((log, index) => {
              const status = getComplianceStatus(log?.isCompliant);
              return (
                <tr key={index} className="border-b border-border hover:bg-muted/30 transition-smooth">
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm text-foreground font-mono">
                    {formatTime(log?.timestamp)}
                  </td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm text-foreground">
                    {log?.stage}
                  </td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm font-semibold text-foreground">
                    {log?.temperature}
                  </td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm text-muted-foreground">
                    {log?.requiredRange}
                  </td>
                  <td className="py-3 px-2 md:px-4">
                    <span className={`flex items-center gap-1 text-xs md:text-sm font-medium ${status?.color}`}>
                      <Icon name={status?.icon} size={16} />
                      {status?.label}
                    </span>
                  </td>
                  <td className="py-3 px-2 md:px-4 text-xs md:text-sm text-foreground">
                    {log?.recordedBy}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {logs?.some(log => !log?.isCompliant) && (
        <div className="mt-4 p-3 md:p-4 bg-error/10 border border-error/20 rounded-md">
          <p className="text-sm md:text-base font-medium text-error flex items-center gap-2">
            <Icon name="AlertTriangle" size={20} />
            Temperature violations detected - Review corrective actions before approval
          </p>
        </div>
      )}
    </div>
  );
};

export default TemperatureLogsTable;