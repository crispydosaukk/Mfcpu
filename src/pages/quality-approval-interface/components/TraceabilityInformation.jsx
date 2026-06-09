import React from 'react';
import Icon from '../../../components/AppIcon';

const TraceabilityInformation = ({ traceabilityData }) => {
  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4 md:mb-6 flex items-center gap-2">
        <Icon name="GitBranch" size={24} />
        Traceability Information
      </h3>
      <div className="space-y-4 md:space-y-6">
        <div className="bg-background border border-border rounded-lg p-3 md:p-4">
          <h4 className="text-base md:text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <Icon name="Package" size={18} />
            Raw Materials Used
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px]">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-2 text-xs md:text-sm font-semibold text-muted-foreground">
                    Material
                  </th>
                  <th className="text-left py-2 px-2 text-xs md:text-sm font-semibold text-muted-foreground">
                    Lot Number
                  </th>
                  <th className="text-left py-2 px-2 text-xs md:text-sm font-semibold text-muted-foreground">
                    Quantity
                  </th>
                  <th className="text-left py-2 px-2 text-xs md:text-sm font-semibold text-muted-foreground">
                    Supplier
                  </th>
                </tr>
              </thead>
              <tbody>
                {traceabilityData?.rawMaterials?.map((material, index) => (
                  <tr key={index} className="border-b border-border">
                    <td className="py-2 px-2 text-xs md:text-sm text-foreground">
                      {material?.name}
                    </td>
                    <td className="py-2 px-2 text-xs md:text-sm font-mono text-foreground">
                      {material?.lotNumber}
                    </td>
                    <td className="py-2 px-2 text-xs md:text-sm text-foreground">
                      {material?.quantity}
                    </td>
                    <td className="py-2 px-2 text-xs md:text-sm text-foreground">
                      {material?.supplier}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-background border border-border rounded-lg p-3 md:p-4">
          <h4 className="text-base md:text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <Icon name="Users" size={18} />
            Staff Accountability
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {traceabilityData?.staffAccountability?.map((staff, index) => (
              <div key={index} className="flex items-start gap-3 p-3 bg-card border border-border rounded-md">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon name="User" size={20} color="var(--color-primary)" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm md:text-base font-semibold text-foreground mb-1">
                    {staff?.name}
                  </p>
                  <p className="text-xs md:text-sm text-muted-foreground mb-1">
                    {staff?.role}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Stage: {staff?.stage}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-background border border-border rounded-lg p-3 md:p-4">
          <h4 className="text-base md:text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <Icon name="Clock" size={18} />
            Production Timeline
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between p-2 hover:bg-muted/30 rounded-md transition-smooth">
              <span className="text-sm md:text-base text-muted-foreground">Start Time:</span>
              <span className="text-sm md:text-base font-semibold text-foreground font-mono">
                {new Date(traceabilityData.timeline.startTime)?.toLocaleString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-muted/30 rounded-md transition-smooth">
              <span className="text-sm md:text-base text-muted-foreground">End Time:</span>
              <span className="text-sm md:text-base font-semibold text-foreground font-mono">
                {new Date(traceabilityData.timeline.endTime)?.toLocaleString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
            </div>
            <div className="flex items-center justify-between p-2 hover:bg-muted/30 rounded-md transition-smooth">
              <span className="text-sm md:text-base text-muted-foreground">Total Duration:</span>
              <span className="text-sm md:text-base font-semibold text-foreground">
                {traceabilityData?.timeline?.totalDuration}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-background border border-border rounded-lg p-3 md:p-4">
          <h4 className="text-base md:text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
            <Icon name="FileText" size={18} />
            Equipment Used
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {traceabilityData?.equipmentUsed?.map((equipment, index) => (
              <div key={index} className="flex items-center gap-2 p-2 bg-card border border-border rounded-md">
                <Icon name="Tool" size={16} className="text-primary" />
                <span className="text-sm text-foreground">{equipment}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraceabilityInformation;