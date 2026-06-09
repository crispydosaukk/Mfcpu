import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const FilterControls = ({ filters, onFilterChange, onReset, resultCount }) => {
  const locationOptions = [
    { value: 'all', label: 'All Locations' },
    { value: 'cold-storage-1', label: 'Cold Storage Unit 1' },
    { value: 'cold-storage-2', label: 'Cold Storage Unit 2' },
    { value: 'cold-storage-3', label: 'Cold Storage Unit 3' },
    { value: 'dry-storage-1', label: 'Dry Storage Area 1' },
    { value: 'dry-storage-2', label: 'Dry Storage Area 2' },
    { value: 'freezer-1', label: 'Freezer Unit 1' },
    { value: 'freezer-2', label: 'Freezer Unit 2' }
  ];

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'vegetables', label: 'Vegetables' },
    { value: 'proteins', label: 'Proteins' },
    { value: 'dairy', label: 'Dairy Products' },
    { value: 'grains', label: 'Grains & Rice' },
    { value: 'spices', label: 'Spices & Condiments' },
    { value: 'oils', label: 'Oils & Fats' },
    { value: 'frozen', label: 'Frozen Items' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'good', label: 'Good Stock' },
    { value: 'low', label: 'Low Stock' },
    { value: 'critical', label: 'Critical Stock' },
    { value: 'expiring', label: 'Expiring Soon' },
    { value: 'expired', label: 'Expired' }
  ];

  const expiryOptions = [
    { value: 'all', label: 'All Expiry' },
    { value: 'today', label: 'Expires Today' },
    { value: '2days', label: 'Within 2 Days' },
    { value: '7days', label: 'Within 7 Days' },
    { value: '30days', label: 'Within 30 Days' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-heading font-semibold text-foreground flex items-center gap-2">
          <Icon name="Filter" size={20} />
          Filter Inventory
        </h2>
        <Button
          variant="ghost"
          size="sm"
          iconName="RotateCcw"
          onClick={onReset}
        >
          Reset
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        <Input
          type="search"
          placeholder="Search products..."
          value={filters?.search}
          onChange={(e) => onFilterChange('search', e?.target?.value)}
          className="w-full"
        />

        <Select
          options={locationOptions}
          value={filters?.location}
          onChange={(value) => onFilterChange('location', value)}
          placeholder="Select location"
        />

        <Select
          options={categoryOptions}
          value={filters?.category}
          onChange={(value) => onFilterChange('category', value)}
          placeholder="Select category"
        />

        <Select
          options={statusOptions}
          value={filters?.status}
          onChange={(value) => onFilterChange('status', value)}
          placeholder="Select status"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select
          options={expiryOptions}
          value={filters?.expiry}
          onChange={(value) => onFilterChange('expiry', value)}
          placeholder="Filter by expiry"
        />

        <div className="flex items-center justify-between px-4 py-2 bg-muted/50 rounded-md">
          <span className="text-sm text-muted-foreground">Results:</span>
          <span className="text-sm font-semibold text-foreground">{resultCount} items</span>
        </div>
      </div>
    </div>
  );
};

export default FilterControls;