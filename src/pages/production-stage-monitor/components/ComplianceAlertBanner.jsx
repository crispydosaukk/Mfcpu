import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ComplianceAlertBanner = ({ violations, onViewDetails }) => {
  if (violations?.length === 0) return null;

  return (
    <div className="bg-error border-2 border-error rounded-lg p-4 md:p-6">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-error-foreground/20 rounded-lg flex items-center justify-center flex-shrink-0">
          <Icon name="AlertTriangle" size={24} className="text-error-foreground" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="text-lg md:text-xl font-heading font-bold text-error-foreground mb-2">
            Critical Temperature Violations Detected
          </h3>
          <p className="text-sm md:text-base text-error-foreground/90 mb-4">
            {violations?.length} batch{violations?.length > 1 ? 'es' : ''} currently outside acceptable temperature ranges. Immediate corrective action required.
          </p>
          
          <div className="space-y-2 mb-4">
            {violations?.map(violation => (
              <div key={violation?.batchId} className="bg-error-foreground/10 rounded-lg p-3">
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-error-foreground">
                      {violation?.batchId}
                    </span>
                    <span className="text-sm text-error-foreground/80">
                      {violation?.productName}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Icon name="Thermometer" size={16} className="text-error-foreground" />
                    <span className="font-mono text-sm font-bold text-error-foreground">
                      {violation?.currentTemperature}°F
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <Button
            variant="outline"
            iconName="ExternalLink"
            iconPosition="left"
            onClick={onViewDetails}
            className="bg-error-foreground text-error hover:bg-error-foreground/90"
          >
            View All Violations
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ComplianceAlertBanner;