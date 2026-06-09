import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FEFOComplianceAlert = ({ violations, onResolve }) => {
  if (!violations || violations?.length === 0) return null;

  return (
    <div className="bg-error/10 border-2 border-error/20 rounded-lg p-4 md:p-6">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 bg-error/20 rounded-md flex items-center justify-center flex-shrink-0">
          <Icon name="AlertTriangle" size={20} className="text-error" />
        </div>
        <div className="flex-1">
          <h3 className="text-base md:text-lg font-heading font-semibold text-error mb-1">
            FEFO Compliance Violations Detected
          </h3>
          <p className="text-sm text-error/80">
            {violations?.length} batch{violations?.length > 1 ? 'es' : ''} require immediate attention
          </p>
        </div>
      </div>
      <div className="space-y-3">
        {violations?.map((violation, index) => (
          <div key={index} className="bg-card border border-error/20 rounded-md p-3 md:p-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex-1">
                <p className="font-medium text-foreground text-sm md:text-base mb-1">
                  {violation?.productName}
                </p>
                <p className="text-xs md:text-sm text-muted-foreground mb-2">
                  Batch: <span className="font-mono">{violation?.batchId}</span>
                </p>
                <div className="flex items-center gap-2 text-xs md:text-sm text-error">
                  <Icon name="Clock" size={14} />
                  <span>Expires in {violation?.hoursRemaining} hours</span>
                </div>
              </div>
              <Button
                variant="default"
                size="sm"
                iconName="ArrowRight"
                iconPosition="right"
                onClick={() => onResolve(violation)}
              >
                Prioritize
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FEFOComplianceAlert;