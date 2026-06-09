import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WasteHistoryList = ({ wasteRecords }) => {
  const [expandedRecord, setExpandedRecord] = useState(null);

  const toggleExpand = (recordId) => {
    setExpandedRecord(expandedRecord === recordId ? null : recordId);
  };

  const getWasteTypeColor = (wasteType) => {
    const colors = {
      spoilage: 'bg-error/10 text-error border-error/20',
      spillage: 'bg-warning/10 text-warning border-warning/20',
      leftovers: 'bg-secondary/10 text-secondary border-secondary/20'
    };
    return colors?.[wasteType] || 'bg-muted text-muted-foreground';
  };

  const getWasteTypeIcon = (wasteType) => {
    const icons = {
      spoilage: 'AlertTriangle',
      spillage: 'Droplet',
      leftovers: 'Archive'
    };
    return icons?.[wasteType] || 'Trash2';
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (wasteRecords?.length === 0) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-sm p-8 text-center">
        <Icon name="Inbox" size={48} className="text-muted-foreground mx-auto mb-3" />
        <p className="text-muted-foreground">No waste records yet</p>
        <p className="text-sm text-muted-foreground mt-1">
          Record waste incidents to maintain HACCP audit trail
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="p-4 md:p-6 border-b border-border">
        <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2">
          <Icon name="History" size={24} />
          Waste History
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Complete audit trail of all waste incidents
        </p>
      </div>

      <div className="divide-y divide-border">
        {wasteRecords?.map((record) => (
          <div key={record?.id} className="p-4 md:p-6 hover:bg-muted/30 transition-colors">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              {/* Left Section */}
              <div className="flex-1">
                <div className="flex items-start gap-3">
                  <div className={`p-2 rounded-md border ${getWasteTypeColor(record?.wasteType)}`}>
                    <Icon name={getWasteTypeIcon(record?.wasteType)} size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-foreground">
                        {record?.wasteTypeLabel}
                      </h3>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${getWasteTypeColor(record?.wasteType)}`}>
                        {record?.wasteTypeLabel}
                      </span>
                    </div>
                    <div className="space-y-1 text-sm text-muted-foreground">
                      <p>
                        <strong className="text-foreground">Batch:</strong> {record?.batchNumber} - {record?.productName}
                      </p>
                      <p>
                        <strong className="text-foreground">Quantity:</strong> {record?.quantity} {record?.unit}
                      </p>
                      <p>
                        <strong className="text-foreground">Staff:</strong> {record?.staffMember}
                      </p>
                      <p>
                        <strong className="text-foreground">Reason:</strong> {record?.reasonLabel}
                      </p>
                      <p className="text-xs">
                        <strong className="text-foreground">Recorded:</strong> {formatDateTime(record?.recordedAt)} by {record?.recordedBy}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Expanded Details */}
                {expandedRecord === record?.id && (
                  <div className="mt-4 ml-11 p-3 bg-muted/50 rounded-md border border-border">
                    <p className="text-sm text-foreground mb-2">
                      <strong>Description:</strong>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {record?.description}
                    </p>
                    {record?.photoEvidence && (
                      <div className="mt-3 flex items-center gap-2 text-sm text-success">
                        <Icon name="Camera" size={16} />
                        <span>Photo evidence captured</span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Right Section - Cost */}
              <div className="flex md:flex-col items-center md:items-end gap-3">
                <div className="text-right">
                  <p className="text-xs text-muted-foreground mb-1">Cost Impact</p>
                  <p className="text-xl font-bold text-destructive">
                    ${record?.totalCost?.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    ${record?.unitCost?.toFixed(2)}/{record?.unit}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName={expandedRecord === record?.id ? 'ChevronUp' : 'ChevronDown'}
                  onClick={() => toggleExpand(record?.id)}
                >
                  {expandedRecord === record?.id ? 'Less' : 'More'}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WasteHistoryList;