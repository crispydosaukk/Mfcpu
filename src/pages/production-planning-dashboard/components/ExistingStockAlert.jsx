import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const ExistingStockAlert = ({ stockItems }) => {
  const [expandedItems, setExpandedItems] = useState([]);

  const toggleExpand = (itemId) => {
    setExpandedItems(prev => 
      prev?.includes(itemId) 
        ? prev?.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const getStockStatusColor = (quantity, threshold) => {
    const numQuantity = parseFloat(quantity);
    if (numQuantity > threshold * 2) return 'bg-error/10 text-error border-error/20';
    if (numQuantity > threshold) return 'bg-warning/10 text-warning border-warning/20';
    return 'bg-success/10 text-success border-success/20';
  };

  const getStockStatusIcon = (quantity, threshold) => {
    const numQuantity = parseFloat(quantity);
    if (numQuantity > threshold * 2) return 'AlertTriangle';
    if (numQuantity > threshold) return 'AlertCircle';
    return 'CheckCircle';
  };

  const getStockStatusText = (quantity, threshold) => {
    const numQuantity = parseFloat(quantity);
    if (numQuantity > threshold * 2) return 'High Stock - Prioritize Usage';
    if (numQuantity > threshold) return 'Moderate Stock - Consider in Planning';
    return 'Optimal Stock Level';
  };

  const calculateDaysUntilExpiry = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getExpiryUrgency = (daysUntilExpiry) => {
    if (daysUntilExpiry <= 1) return { color: 'text-error', icon: 'AlertTriangle', text: 'Expires Today/Tomorrow' };
    if (daysUntilExpiry <= 3) return { color: 'text-warning', icon: 'Clock', text: `${daysUntilExpiry} days remaining` };
    return { color: 'text-success', icon: 'Calendar', text: `${daysUntilExpiry} days remaining` };
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-warning/10 rounded-md flex items-center justify-center">
            <Icon name="Package" size={20} color="var(--color-warning)" />
          </div>
          <div>
            <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
              Existing Stock Alerts
            </h2>
            <p className="text-sm text-muted-foreground">
              FEFO inventory requiring attention
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-warning/10 rounded-md">
          <Icon name="TrendingUp" size={16} color="var(--color-warning)" />
          <span className="text-sm font-medium text-warning">
            {stockItems?.length} Items
          </span>
        </div>
      </div>
      <div className="space-y-3">
        {stockItems?.map((item) => {
          const isExpanded = expandedItems?.includes(item?.id);
          const daysUntilExpiry = calculateDaysUntilExpiry(item?.expiryDate);
          const expiryUrgency = getExpiryUrgency(daysUntilExpiry);
          const threshold = 15;

          return (
            <div
              key={item?.id}
              className={`
                border rounded-lg transition-smooth overflow-hidden
                ${getStockStatusColor(item?.quantity, threshold)}
              `}
            >
              <div 
                className="p-4 cursor-pointer hover:bg-background/50"
                onClick={() => toggleExpand(item?.id)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0 bg-background">
                    <Image
                      src={item?.image}
                      alt={item?.imageAlt}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <h3 className="font-medium text-foreground mb-1">
                          {item?.product}
                        </h3>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-mono font-medium">
                            {item?.batchNumber}
                          </span>
                          <span className="text-muted-foreground">•</span>
                          <span className="text-muted-foreground">
                            {item?.location}
                          </span>
                        </div>
                      </div>
                      <Icon 
                        name={isExpanded ? 'ChevronUp' : 'ChevronDown'} 
                        size={20} 
                        className="flex-shrink-0"
                      />
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Quantity</p>
                        <p className="font-mono font-medium text-sm">
                          {item?.quantity} {item?.unit}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Status</p>
                        <div className="flex items-center gap-1">
                          <Icon 
                            name={getStockStatusIcon(item?.quantity, threshold)} 
                            size={14} 
                          />
                          <span className="text-xs font-medium">
                            {item?.quantity > threshold * 2 ? 'High' : item?.quantity > threshold ? 'Moderate' : 'Optimal'}
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Expiry</p>
                        <div className="flex items-center gap-1">
                          <Icon 
                            name={expiryUrgency?.icon} 
                            size={14} 
                            className={expiryUrgency?.color}
                          />
                          <span className={`text-xs font-medium ${expiryUrgency?.color}`}>
                            {daysUntilExpiry}d
                          </span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-muted-foreground mb-1">Temperature</p>
                        <p className="font-mono font-medium text-sm">
                          {item?.temperature}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs">
                      <Icon 
                        name={getStockStatusIcon(item?.quantity, threshold)} 
                        size={14} 
                      />
                      <span className="font-medium">
                        {getStockStatusText(item?.quantity, threshold)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-border/50 bg-background/30">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Production Details</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Production Date:</span>
                          <span className="font-medium">
                            {new Date(item.productionDate)?.toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Expiry Date:</span>
                          <span className={`font-medium ${expiryUrgency?.color}`}>
                            {new Date(item.expiryDate)?.toLocaleDateString('en-US', { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric' 
                            })}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Produced By:</span>
                          <span className="font-medium">{item?.producedBy}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-muted-foreground mb-2">Storage Information</p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Storage Type:</span>
                          <span className="font-medium">{item?.storageType}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Location:</span>
                          <span className="font-medium">{item?.location}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Last Checked:</span>
                          <span className="font-medium">
                            {new Date(item.lastChecked)?.toLocaleTimeString('en-US', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 h-9 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 transition-smooth text-sm font-medium">
                      <Icon name="ArrowRight" size={14} />
                      Use in Production
                    </button>
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 h-9 rounded-md bg-background text-foreground hover:bg-muted transition-smooth text-sm font-medium border border-border">
                      <Icon name="Eye" size={14} />
                      View Full Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExistingStockAlert;