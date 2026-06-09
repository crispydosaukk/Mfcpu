import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FEFOComplianceAlert = ({ violations, onResolve }) => {
  if (!violations || violations?.length === 0) return null;

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical':
        return 'bg-error/10 border-error text-error';
      case 'warning':
        return 'bg-warning/10 border-warning text-warning';
      default:
        return 'bg-primary/10 border-primary text-primary';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical':
        return 'AlertTriangle';
      case 'warning':
        return 'AlertCircle';
      default:
        return 'Info';
    }
  };

  return (
    <div className="space-y-3">
      {violations?.map((violation) => (
        <div
          key={violation?.id}
          className={`
            border-2 rounded-lg p-4 transition-smooth
            ${getSeverityColor(violation?.severity)}
          `}
        >
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 mt-0.5">
              <Icon name={getSeverityIcon(violation?.severity)} size={24} />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="font-heading font-semibold mb-2">
                {violation?.title}
              </h3>
              <p className="text-sm mb-3 opacity-90">
                {violation?.message}
              </p>

              <div className="bg-background/50 rounded-md p-3 mb-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs opacity-70 mb-1">Older Stock Available</p>
                    <p className="text-sm font-mono font-medium">
                      Lot: {violation?.olderLot}
                    </p>
                    <p className="text-xs opacity-70 mt-1">
                      Expires: {new Date(violation.olderExpiry)?.toLocaleDateString()}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs opacity-70 mb-1">Attempted Selection</p>
                    <p className="text-sm font-mono font-medium">
                      Lot: {violation?.attemptedLot}
                    </p>
                    <p className="text-xs opacity-70 mt-1">
                      Expires: {new Date(violation.attemptedExpiry)?.toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-2">
                <Button
                  variant="default"
                  size="sm"
                  iconName="CheckCircle"
                  iconPosition="left"
                  onClick={() => onResolve(violation?.id, 'use-older')}
                  className="flex-1"
                >
                  Use Older Stock
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="FileText"
                  iconPosition="left"
                  onClick={() => onResolve(violation?.id, 'document')}
                  className="flex-1"
                >
                  Document Override
                </Button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FEFOComplianceAlert;