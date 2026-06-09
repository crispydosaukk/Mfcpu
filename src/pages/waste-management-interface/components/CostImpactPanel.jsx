import React from 'react';
import Icon from '../../../components/AppIcon';

const CostImpactPanel = ({ totalWasteCost, wasteRecords }) => {
  const calculateWasteByType = () => {
    const byType = {
      spoilage: { count: 0, cost: 0 },
      spillage: { count: 0, cost: 0 },
      leftovers: { count: 0, cost: 0 }
    };

    wasteRecords?.forEach(record => {
      if (byType?.[record?.wasteType]) {
        byType[record?.wasteType].count += 1;
        byType[record?.wasteType].cost += record?.totalCost;
      }
    });

    return byType;
  };

  const wasteByType = calculateWasteByType();
  const todayDate = new Date()?.toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm h-fit sticky top-20">
      <div className="p-4 md:p-6 border-b border-border">
        <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2">
          <Icon name="DollarSign" size={24} />
          Cost Impact Analysis
        </h2>
        <p className="text-xs text-muted-foreground mt-1">
          Real-time financial impact visibility
        </p>
      </div>

      <div className="p-4 md:p-6 space-y-4">
        {/* Total Waste Cost */}
        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-muted-foreground">Total Waste Cost</span>
            <Icon name="TrendingUp" size={16} className="text-destructive" />
          </div>
          <p className="text-3xl font-bold text-destructive">
            ${totalWasteCost?.toFixed(2)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            As of {todayDate}
          </p>
        </div>

        {/* Waste by Type Breakdown */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Breakdown by Type</h3>
          
          {/* Spoilage */}
          <div className="p-3 bg-muted/50 rounded-md border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-error"></div>
                <span className="text-sm font-medium text-foreground">Spoilage</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {wasteByType?.spoilage?.count} incidents
              </span>
            </div>
            <p className="text-lg font-semibold text-error">
              ${wasteByType?.spoilage?.cost?.toFixed(2)}
            </p>
          </div>

          {/* Spillage */}
          <div className="p-3 bg-muted/50 rounded-md border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-warning"></div>
                <span className="text-sm font-medium text-foreground">Spillage</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {wasteByType?.spillage?.count} incidents
              </span>
            </div>
            <p className="text-lg font-semibold text-warning">
              ${wasteByType?.spillage?.cost?.toFixed(2)}
            </p>
          </div>

          {/* Leftovers */}
          <div className="p-3 bg-muted/50 rounded-md border border-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-secondary"></div>
                <span className="text-sm font-medium text-foreground">Leftovers</span>
              </div>
              <span className="text-xs text-muted-foreground">
                {wasteByType?.leftovers?.count} incidents
              </span>
            </div>
            <p className="text-lg font-semibold text-secondary">
              ${wasteByType?.leftovers?.cost?.toFixed(2)}
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="pt-4 border-t border-border">
          <h3 className="text-sm font-semibold text-foreground mb-3">Quick Statistics</h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Total Incidents</span>
              <span className="text-sm font-semibold text-foreground">
                {wasteRecords?.length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Average Cost/Incident</span>
              <span className="text-sm font-semibold text-foreground">
                ${wasteRecords?.length > 0 
                  ? (totalWasteCost / wasteRecords?.length)?.toFixed(2) 
                  : '0.00'
                }
              </span>
            </div>
          </div>
        </div>

        {/* HACCP Compliance Note */}
        <div className="p-3 bg-primary/5 border border-primary/20 rounded-md">
          <div className="flex items-start gap-2">
            <Icon name="Shield" size={16} className="text-primary mt-0.5" />
            <div>
              <p className="text-xs font-medium text-foreground">HACCP Compliance</p>
              <p className="text-xs text-muted-foreground mt-1">
                All waste records include batch linkage and staff accountability for complete audit trail
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CostImpactPanel;