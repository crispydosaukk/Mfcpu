import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InventoryTable = ({ inventory, onTransfer, onAddStock, onViewDetails }) => {
  const [sortField, setSortField] = useState('expiryDate');
  const [sortDirection, setSortDirection] = useState('asc');

  const getExpiryStatus = (expiryDate) => {
    const today = new Date('2026-01-18');
    const expiry = new Date(expiryDate);
    const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

    if (daysUntilExpiry < 0) return { status: 'expired', color: 'bg-error text-error-foreground', label: 'Expired' };
    if (daysUntilExpiry <= 2) return { status: 'critical', color: 'bg-error text-error-foreground', label: `${daysUntilExpiry}d` };
    if (daysUntilExpiry <= 7) return { status: 'warning', color: 'bg-warning text-warning-foreground', label: `${daysUntilExpiry}d` };
    return { status: 'good', color: 'bg-success text-success-foreground', label: `${daysUntilExpiry}d` };
  };

  const getStockStatus = (current, minimum) => {
    const percentage = (current / minimum) * 100;
    if (percentage <= 50) return { color: 'bg-error text-error-foreground', label: 'Critical' };
    if (percentage <= 100) return { color: 'bg-warning text-warning-foreground', label: 'Low' };
    return { color: 'bg-success text-success-foreground', label: 'Good' };
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const sortedInventory = [...inventory]?.sort((a, b) => {
    let aValue = a?.[sortField];
    let bValue = b?.[sortField];

    if (sortField === 'expiryDate') {
      aValue = new Date(aValue);
      bValue = new Date(bValue);
    }

    if (sortDirection === 'asc') {
      return aValue > bValue ? 1 : -1;
    }
    return aValue < bValue ? 1 : -1;
  });

  const SortIcon = ({ field }) => {
    if (sortField !== field) return <Icon name="ChevronsUpDown" size={16} className="text-muted-foreground" />;
    return <Icon name={sortDirection === 'asc' ? 'ChevronUp' : 'ChevronDown'} size={16} className="text-primary" />;
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Desktop Table View */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50 border-b border-border">
            <tr>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('productName')}
                  className="flex items-center gap-2 font-heading font-semibold text-sm text-foreground hover:text-primary transition-smooth"
                >
                  Product Name
                  <SortIcon field="productName" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('lotNumber')}
                  className="flex items-center gap-2 font-heading font-semibold text-sm text-foreground hover:text-primary transition-smooth"
                >
                  Lot Number
                  <SortIcon field="lotNumber" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('currentStock')}
                  className="flex items-center gap-2 font-heading font-semibold text-sm text-foreground hover:text-primary transition-smooth"
                >
                  Stock Level
                  <SortIcon field="currentStock" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('storageLocation')}
                  className="flex items-center gap-2 font-heading font-semibold text-sm text-foreground hover:text-primary transition-smooth"
                >
                  Location
                  <SortIcon field="storageLocation" />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('expiryDate')}
                  className="flex items-center gap-2 font-heading font-semibold text-sm text-foreground hover:text-primary transition-smooth"
                >
                  Expiry Date
                  <SortIcon field="expiryDate" />
                </button>
              </th>
              <th className="px-4 py-3 text-right font-heading font-semibold text-sm text-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedInventory?.map((item) => {
              const expiryStatus = getExpiryStatus(item?.expiryDate);
              const stockStatus = getStockStatus(item?.currentStock, item?.minimumStock);

              return (
                <tr key={item?.id} className="hover:bg-muted/30 transition-smooth">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                        <Icon name="Package" size={20} className="text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{item?.productName}</p>
                        <p className="text-sm text-muted-foreground">{item?.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="font-mono text-sm text-foreground">{item?.lotNumber}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-semibold text-foreground">{item?.currentStock} {item?.unit}</span>
                        <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${stockStatus?.color}`}>
                          {stockStatus?.label}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground">Min: {item?.minimumStock} {item?.unit}</p>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <Icon name="MapPin" size={16} className="text-muted-foreground" />
                      <span className="text-sm text-foreground">{item?.storageLocation}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex flex-col gap-1">
                      <span className="text-sm text-foreground">{new Date(item.expiryDate)?.toLocaleDateString('en-US')}</span>
                      <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium ${expiryStatus?.color} w-fit`}>
                        <Icon name="Clock" size={12} />
                        {expiryStatus?.label}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        iconName="Eye"
                        onClick={() => onViewDetails(item)}
                      >
                        View
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        iconName="ArrowRightLeft"
                        onClick={() => onTransfer(item)}
                      >
                        Transfer
                      </Button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Mobile Card View */}
      <div className="lg:hidden divide-y divide-border">
        {sortedInventory?.map((item) => {
          const expiryStatus = getExpiryStatus(item?.expiryDate);
          const stockStatus = getStockStatus(item?.currentStock, item?.minimumStock);

          return (
            <div key={item?.id} className="p-4 hover:bg-muted/30 transition-smooth">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3 flex-1">
                  <div className="w-12 h-12 bg-primary/10 rounded-md flex items-center justify-center flex-shrink-0">
                    <Icon name="Package" size={24} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-foreground mb-1">{item?.productName}</h3>
                    <p className="text-sm text-muted-foreground">{item?.category}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-md text-xs font-medium ${expiryStatus?.color} flex-shrink-0`}>
                  {expiryStatus?.label}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Lot Number</p>
                  <p className="font-mono text-sm text-foreground">{item?.lotNumber}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Location</p>
                  <p className="text-sm text-foreground flex items-center gap-1">
                    <Icon name="MapPin" size={14} />
                    {item?.storageLocation}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Stock Level</p>
                  <div className="flex items-center gap-2">
                    <p className="font-mono font-semibold text-foreground">{item?.currentStock} {item?.unit}</p>
                    <span className={`px-2 py-0.5 rounded-md text-xs font-medium ${stockStatus?.color}`}>
                      {stockStatus?.label}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Expiry Date</p>
                  <p className="text-sm text-foreground">{new Date(item.expiryDate)?.toLocaleDateString('en-US')}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Eye"
                  fullWidth
                  onClick={() => onViewDetails(item)}
                >
                  View Details
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="ArrowRightLeft"
                  fullWidth
                  onClick={() => onTransfer(item)}
                >
                  Transfer
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InventoryTable;