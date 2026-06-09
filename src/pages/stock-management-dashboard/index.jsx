import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import InventoryTable from './components/InventoryTable';
import InventorySummary from './components/InventorySummary';
import FilterControls from './components/FilterControls';
import StorageCapacity from './components/StorageCapacity';
import AddStockModal from './components/AddStockModal';
import TransferModal from './components/TransferModal';
import ItemDetailsModal from './components/ItemDetailsModal';

const StockManagementDashboard = () => {
  const [isAddStockModalOpen, setIsAddStockModalOpen] = useState(false);
  const [isTransferModalOpen, setIsTransferModalOpen] = useState(false);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const [filters, setFilters] = useState({
    search: '',
    location: 'all',
    category: 'all',
    status: 'all',
    expiry: 'all'
  });

  const [inventory] = useState([
    {
      id: 1,
      productName: 'Chicken Breast',
      category: 'Proteins',
      lotNumber: 'LOT-2401-CB-089',
      currentStock: 45,
      minimumStock: 30,
      unit: 'kg',
      storageLocation: 'Cold Storage Unit 1',
      storageTemp: '2°C',
      expiryDate: '2026-01-20',
      receivedDate: '2026-01-15',
      supplierName: 'Fresh Poultry Suppliers Inc.',
      supplierContact: '+1-555-0123'
    },
    {
      id: 2,
      productName: 'Basmati Rice',
      category: 'Grains',
      lotNumber: 'LOT-2401-BR-156',
      currentStock: 120,
      minimumStock: 100,
      unit: 'kg',
      storageLocation: 'Dry Storage Area 1',
      storageTemp: 'Room Temp',
      expiryDate: '2026-07-15',
      receivedDate: '2026-01-10',
      supplierName: 'Premium Grains Co.',
      supplierContact: '+1-555-0124'
    },
    {
      id: 3,
      productName: 'Fresh Tomatoes',
      category: 'Vegetables',
      lotNumber: 'LOT-2401-FT-234',
      currentStock: 25,
      minimumStock: 40,
      unit: 'kg',
      storageLocation: 'Cold Storage Unit 2',
      storageTemp: '4°C',
      expiryDate: '2026-01-22',
      receivedDate: '2026-01-17',
      supplierName: 'Farm Fresh Produce',
      supplierContact: '+1-555-0125'
    },
    {
      id: 4,
      productName: 'Paneer',
      category: 'Dairy',
      lotNumber: 'LOT-2401-PN-445',
      currentStock: 18,
      minimumStock: 25,
      unit: 'kg',
      storageLocation: 'Cold Storage Unit 3',
      storageTemp: '3°C',
      expiryDate: '2026-01-25',
      receivedDate: '2026-01-16',
      supplierName: 'Dairy Delights Ltd.',
      supplierContact: '+1-555-0126'
    },
    {
      id: 5,
      productName: 'Garam Masala',
      category: 'Spices',
      lotNumber: 'LOT-2401-GM-678',
      currentStock: 8,
      minimumStock: 5,
      unit: 'kg',
      storageLocation: 'Dry Storage Area 2',
      storageTemp: 'Room Temp',
      expiryDate: '2026-12-31',
      receivedDate: '2026-01-05',
      supplierName: 'Spice Masters International',
      supplierContact: '+1-555-0127'
    },
    {
      id: 6,
      productName: 'Cooking Oil',
      category: 'Oils',
      lotNumber: 'LOT-2401-CO-890',
      currentStock: 65,
      minimumStock: 50,
      unit: 'ltr',
      storageLocation: 'Dry Storage Area 1',
      storageTemp: 'Room Temp',
      expiryDate: '2026-09-30',
      receivedDate: '2026-01-08',
      supplierName: 'Golden Oil Suppliers',
      supplierContact: '+1-555-0128'
    },
    {
      id: 7,
      productName: 'Frozen Peas',
      category: 'Frozen',
      lotNumber: 'LOT-2401-FP-123',
      currentStock: 40,
      minimumStock: 30,
      unit: 'kg',
      storageLocation: 'Freezer Unit 1',
      storageTemp: '-18°C',
      expiryDate: '2026-06-30',
      receivedDate: '2026-01-12',
      supplierName: 'Frozen Foods Direct',
      supplierContact: '+1-555-0129'
    },
    {
      id: 8,
      productName: 'Onions',
      category: 'Vegetables',
      lotNumber: 'LOT-2401-ON-567',
      currentStock: 55,
      minimumStock: 50,
      unit: 'kg',
      storageLocation: 'Dry Storage Area 2',
      storageTemp: 'Room Temp',
      expiryDate: '2026-02-15',
      receivedDate: '2026-01-14',
      supplierName: 'Farm Fresh Produce',
      supplierContact: '+1-555-0125'
    }
  ]);

  const [storageLocations] = useState([
    { id: 1, name: 'Cold Storage Unit 1', currentCapacity: 450, maxCapacity: 500 },
    { id: 2, name: 'Cold Storage Unit 2', currentCapacity: 380, maxCapacity: 500 },
    { id: 3, name: 'Cold Storage Unit 3', currentCapacity: 420, maxCapacity: 500 },
    { id: 4, name: 'Dry Storage Area 1', currentCapacity: 850, maxCapacity: 1000 },
    { id: 5, name: 'Dry Storage Area 2', currentCapacity: 720, maxCapacity: 1000 },
    { id: 6, name: 'Freezer Unit 1', currentCapacity: 280, maxCapacity: 300 },
    { id: 7, name: 'Freezer Unit 2', currentCapacity: 240, maxCapacity: 300 }
  ]);

  const getFilteredInventory = () => {
    return inventory?.filter(item => {
      const matchesSearch = item?.productName?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
                          item?.lotNumber?.toLowerCase()?.includes(filters?.search?.toLowerCase());
      const matchesLocation = filters?.location === 'all' || item?.storageLocation === filters?.location;
      const matchesCategory = filters?.category === 'all' || item?.category?.toLowerCase() === filters?.category;

      let matchesStatus = true;
      if (filters?.status !== 'all') {
        const stockPercentage = (item?.currentStock / item?.minimumStock) * 100;
        if (filters?.status === 'critical' && stockPercentage > 50) matchesStatus = false;
        if (filters?.status === 'low' && (stockPercentage <= 50 || stockPercentage > 100)) matchesStatus = false;
        if (filters?.status === 'good' && stockPercentage <= 100) matchesStatus = false;
      }

      let matchesExpiry = true;
      if (filters?.expiry !== 'all') {
        const today = new Date('2026-01-18');
        const expiry = new Date(item.expiryDate);
        const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

        if (filters?.expiry === 'today' && daysUntilExpiry !== 0) matchesExpiry = false;
        if (filters?.expiry === '2days' && daysUntilExpiry > 2) matchesExpiry = false;
        if (filters?.expiry === '7days' && daysUntilExpiry > 7) matchesExpiry = false;
        if (filters?.expiry === '30days' && daysUntilExpiry > 30) matchesExpiry = false;
      }

      return matchesSearch && matchesLocation && matchesCategory && matchesStatus && matchesExpiry;
    });
  };

  const filteredInventory = getFilteredInventory();

  const calculateSummary = () => {
    const totalValue = inventory?.reduce((sum, item) => sum + (item?.currentStock * 15), 0);
    const totalItems = inventory?.length;
    
    const today = new Date('2026-01-18');
    const expiringItems = inventory?.filter(item => {
      const expiry = new Date(item.expiryDate);
      const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));
      return daysUntilExpiry <= 7 && daysUntilExpiry >= 0;
    })?.length;

    const lowStockItems = inventory?.filter(item => {
      const percentage = (item?.currentStock / item?.minimumStock) * 100;
      return percentage <= 100;
    })?.length;

    return { totalValue, totalItems, expiringItems, lowStockItems };
  };

  const summary = calculateSummary();

  const handleFilterChange = (field, value) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      search: '',
      location: 'all',
      category: 'all',
      status: 'all',
      expiry: 'all'
    });
  };

  const handleAddStock = (stockData) => {
    console.log('Adding stock:', stockData);
    setIsAddStockModalOpen(false);
  };

  const handleTransfer = (item) => {
    setSelectedItem(item);
    setIsTransferModalOpen(true);
  };

  const handleTransferSubmit = (transferData) => {
    console.log('Transferring stock:', transferData);
    setIsTransferModalOpen(false);
    setSelectedItem(null);
  };

  const handleViewDetails = (item) => {
    setSelectedItem(item);
    setIsDetailsModalOpen(true);
  };

  const handleGenerateReport = () => {
    console.log('Generating inventory report...');
  };

  return (
    <>
      <Helmet>
        <title>Stock Management Dashboard - CentralKitchen</title>
        <meta name="description" content="Comprehensive inventory management with real-time stock levels, FEFO tracking, and storage location monitoring for central kitchen operations" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="px-4 md:px-6 lg:px-8 py-6 md:py-8 max-w-[1920px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6 md:mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Stock Management Dashboard
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Real-time inventory tracking with FEFO compliance and storage management
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button
                variant="outline"
                iconName="Download"
                onClick={handleGenerateReport}
              >
                Generate Report
              </Button>
              <Button
                variant="default"
                iconName="Plus"
                onClick={() => setIsAddStockModalOpen(true)}
              >
                Add Stock
              </Button>
            </div>
          </div>

          <InventorySummary summary={summary} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8">
            <div className="lg:col-span-2 space-y-4 md:space-y-6">
              <FilterControls
                filters={filters}
                onFilterChange={handleFilterChange}
                onReset={handleResetFilters}
                resultCount={filteredInventory?.length}
              />

              <InventoryTable
                inventory={filteredInventory}
                onTransfer={handleTransfer}
                onAddStock={() => setIsAddStockModalOpen(true)}
                onViewDetails={handleViewDetails}
              />
            </div>

            <div className="space-y-4 md:space-y-6">
              <StorageCapacity locations={storageLocations} />

              <div className="bg-card border border-border rounded-lg p-4 md:p-6">
                <h2 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Icon name="AlertTriangle" size={20} />
                  Critical Alerts
                </h2>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-error/10 border border-error/20 rounded-lg">
                    <Icon name="AlertCircle" size={20} className="text-error flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">Low Stock Alert</p>
                      <p className="text-xs text-muted-foreground">Fresh Tomatoes below minimum threshold</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-warning/10 border border-warning/20 rounded-lg">
                    <Icon name="Clock" size={20} className="text-warning flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">Expiring Soon</p>
                      <p className="text-xs text-muted-foreground">Chicken Breast expires in 2 days</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-error/10 border border-error/20 rounded-lg">
                    <Icon name="Database" size={20} className="text-error flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-foreground mb-1">Storage Capacity</p>
                      <p className="text-xs text-muted-foreground">Freezer Unit 1 at 93% capacity</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 md:p-6">
                <div className="flex items-start gap-3 mb-4">
                  <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-foreground mb-1">FEFO Protocol Active</h3>
                    <p className="text-xs text-muted-foreground">
                      First Expired First Out system automatically prioritizes items with earlier expiry dates for dispatch operations.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        <AddStockModal
          isOpen={isAddStockModalOpen}
          onClose={() => setIsAddStockModalOpen(false)}
          onSubmit={handleAddStock}
        />

        <TransferModal
          isOpen={isTransferModalOpen}
          onClose={() => {
            setIsTransferModalOpen(false);
            setSelectedItem(null);
          }}
          onSubmit={handleTransferSubmit}
          item={selectedItem}
        />

        <ItemDetailsModal
          isOpen={isDetailsModalOpen}
          onClose={() => {
            setIsDetailsModalOpen(false);
            setSelectedItem(null);
          }}
          item={selectedItem}
        />
      </div>
    </>
  );
};

export default StockManagementDashboard;