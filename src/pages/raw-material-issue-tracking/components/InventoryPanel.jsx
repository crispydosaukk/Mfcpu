import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const InventoryPanel = ({ inventory, onSelectMaterial }) => {
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'cold-storage-1', label: 'Cold Storage 1' },
    { value: 'cold-storage-2', label: 'Cold Storage 2' },
    { value: 'dry-storage-a', label: 'Dry Storage A' },
    { value: 'freezer-1', label: 'Freezer 1' }
  ];

  const getExpiryStatus = (expiryDate) => {
    const today = new Date();
    const expiry = new Date(expiryDate);
    const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

    if (daysUntilExpiry < 0) return { status: 'expired', color: 'bg-error text-error-foreground', label: 'Expired' };
    if (daysUntilExpiry <= 3) return { status: 'critical', color: 'bg-error text-error-foreground', label: `${daysUntilExpiry}d left` };
    if (daysUntilExpiry <= 7) return { status: 'warning', color: 'bg-warning text-warning-foreground', label: `${daysUntilExpiry}d left` };
    return { status: 'good', color: 'bg-success text-success-foreground', label: `${daysUntilExpiry}d left` };
  };

  const getStockLevel = (current, minimum) => {
    const percentage = (current / minimum) * 100;
    if (percentage <= 25) return { status: 'critical', color: 'text-error', icon: 'AlertTriangle' };
    if (percentage <= 50) return { status: 'low', color: 'text-warning', icon: 'AlertCircle' };
    return { status: 'good', color: 'text-success', icon: 'CheckCircle' };
  };

  const filteredInventory = inventory?.filter(item => {
    const matchesLocation = selectedLocation === 'all' || item?.storageLocation === selectedLocation;
    const matchesSearch = item?.name?.toLowerCase()?.includes(searchQuery?.toLowerCase()) ||
                         item?.lotNumber?.toLowerCase()?.includes(searchQuery?.toLowerCase());
    return matchesLocation && matchesSearch;
  });

  const sortedInventory = [...filteredInventory]?.sort((a, b) => {
    return new Date(a.expiryDate) - new Date(b.expiryDate);
  });

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="p-4 md:p-6 border-b border-border">
        <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2 mb-4">
          <Icon name="Database" size={24} />
          Current Inventory (FEFO Sorted)
        </h2>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Icon 
              name="Search" 
              size={18} 
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" 
            />
            <input
              type="text"
              placeholder="Search materials or lot numbers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e?.target?.value)}
              className="w-full h-10 pl-10 pr-4 bg-background border border-input rounded-md text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <select
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e?.target?.value)}
            className="h-10 px-4 bg-background border border-input rounded-md text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {locations?.map(loc => (
              <option key={loc?.value} value={loc?.value}>{loc?.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="p-4 md:p-6">
        {sortedInventory?.length === 0 ? (
          <div className="text-center py-12">
            <Icon name="Package" size={48} className="mx-auto mb-3 text-muted-foreground" />
            <p className="text-muted-foreground">No materials found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {sortedInventory?.map((item) => {
              const expiryInfo = getExpiryStatus(item?.expiryDate);
              const stockInfo = getStockLevel(item?.currentStock, item?.minimumStock);
              const isFEFORecommended = sortedInventory?.indexOf(item) === 0;

              return (
                <div
                  key={item?.id}
                  className={`
                    bg-background border rounded-lg p-4 transition-smooth
                    ${isFEFORecommended ? 'border-primary shadow-md' : 'border-border hover:border-primary/50'}
                  `}
                >
                  {isFEFORecommended && (
                    <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border">
                      <Icon name="TrendingUp" size={16} className="text-primary" />
                      <span className="text-xs font-medium text-primary">
                        FEFO Recommended - Use First
                      </span>
                    </div>
                  )}
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-md overflow-hidden bg-muted flex-shrink-0">
                      <Image
                        src={item?.image}
                        alt={item?.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1">
                          <h3 className="font-medium text-foreground mb-1">
                            {item?.name}
                          </h3>
                          <p className="text-sm text-muted-foreground font-mono">
                            Lot: {item?.lotNumber}
                          </p>
                        </div>
                        <span className={`
                          px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap
                          ${expiryInfo?.color}
                        `}>
                          {expiryInfo?.label}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-3">
                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Current Stock</p>
                          <div className="flex items-center gap-2">
                            <Icon name={stockInfo?.icon} size={16} className={stockInfo?.color} />
                            <span className="font-mono text-sm font-medium text-foreground">
                              {item?.currentStock} {item?.unit}
                            </span>
                          </div>
                        </div>

                        <div>
                          <p className="text-xs text-muted-foreground mb-1">Storage</p>
                          <div className="flex items-center gap-1">
                            <Icon name="MapPin" size={14} className="text-muted-foreground" />
                            <span className="text-sm text-foreground">
                              {item?.storageLocationLabel}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                        <Icon name="Calendar" size={12} />
                        <span>Expiry: {new Date(item.expiryDate)?.toLocaleDateString()}</span>
                      </div>

                      <Button
                        variant={isFEFORecommended ? 'default' : 'outline'}
                        size="sm"
                        iconName="ArrowRight"
                        iconPosition="right"
                        onClick={() => onSelectMaterial(item)}
                        fullWidth
                      >
                        Select for Issue
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryPanel;