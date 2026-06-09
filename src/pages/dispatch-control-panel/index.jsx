import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Select from '../../components/ui/Select';
import OrderCard from './components/OrderCard';
import BatchInventoryList from './components/BatchInventoryList';
import BatchAssignmentModal from './components/BatchAssignmentModal';
import DispatchSummaryPanel from './components/DispatchSummaryPanel';
import FEFOComplianceAlert from './components/FEFOComplianceAlert';

const DispatchControlPanel = () => {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [selectedBatches, setSelectedBatches] = useState([]);
  const [isAssignmentModalOpen, setIsAssignmentModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const dispatchStats = {
    pendingOrders: 12,
    readyOrders: 8,
    dispatchedToday: 45,
    criticalExpiry: 3
  };

  const fefoViolations = [
    {
      batchId: 'CK-2401-142',
      productName: 'Chicken Tikka Masala',
      hoursRemaining: 18,
      availableQuantity: '25 kg'
    },
    {
      batchId: 'CK-2401-138',
      productName: 'Vegetable Biryani',
      hoursRemaining: 22,
      availableQuantity: '30 kg'
    },
    {
      batchId: 'CK-2401-135',
      productName: 'Butter Chicken',
      hoursRemaining: 20,
      availableQuantity: '20 kg'
    }
  ];

  const pendingOrders = [
    {
      orderId: 'ORD-2026-1845',
      customerName: 'Riverside Restaurant',
      orderTime: '2026-01-18T18:30:00',
      deliveryLocation: 'Downtown District',
      priority: 'urgent',
      status: 'pending',
      items: [
        { productName: 'Chicken Tikka Masala', quantity: '40 kg', assignedQuantity: 0 },
        { productName: 'Vegetable Biryani', quantity: '30 kg', assignedQuantity: 0 }
      ]
    },
    {
      orderId: 'ORD-2026-1846',
      customerName: 'Grand Hotel Banquet',
      orderTime: '2026-01-18T19:00:00',
      deliveryLocation: 'Business Park',
      priority: 'high',
      status: 'partial',
      items: [
        { productName: 'Butter Chicken', quantity: '50 kg', assignedQuantity: 30 },
        { productName: 'Dal Makhani', quantity: '25 kg', assignedQuantity: 0 }
      ]
    },
    {
      orderId: 'ORD-2026-1847',
      customerName: 'City Cafe Chain',
      orderTime: '2026-01-18T19:15:00',
      deliveryLocation: 'Mall Complex',
      priority: 'normal',
      status: 'pending',
      items: [
        { productName: 'Paneer Tikka', quantity: '20 kg', assignedQuantity: 0 }
      ]
    }
  ];

  const availableBatches = [
    {
      batchId: 'CK-2401-142',
      productName: 'Chicken Tikka Masala',
      availableQuantity: '25 kg',
      expiryDate: '2026-01-19T14:30:00',
      storageLocation: 'Cold Store A-2',
      temperature: '2°C',
      fefoRecommended: true
    },
    {
      batchId: 'CK-2401-148',
      productName: 'Chicken Tikka Masala',
      availableQuantity: '35 kg',
      expiryDate: '2026-01-20T10:00:00',
      storageLocation: 'Cold Store A-3',
      temperature: '3°C',
      fefoRecommended: false
    },
    {
      batchId: 'CK-2401-138',
      productName: 'Vegetable Biryani',
      availableQuantity: '30 kg',
      expiryDate: '2026-01-19T16:00:00',
      storageLocation: 'Cold Store B-1',
      temperature: '2°C',
      fefoRecommended: true
    },
    {
      batchId: 'CK-2401-145',
      productName: 'Butter Chicken',
      availableQuantity: '40 kg',
      expiryDate: '2026-01-20T12:00:00',
      storageLocation: 'Cold Store A-1',
      temperature: '3°C',
      fefoRecommended: true
    },
    {
      batchId: 'CK-2401-150',
      productName: 'Dal Makhani',
      availableQuantity: '28 kg',
      expiryDate: '2026-01-21T09:00:00',
      storageLocation: 'Cold Store B-2',
      temperature: '2°C',
      fefoRecommended: true
    },
    {
      batchId: 'CK-2401-152',
      productName: 'Paneer Tikka',
      availableQuantity: '22 kg',
      expiryDate: '2026-01-20T15:00:00',
      storageLocation: 'Cold Store A-4',
      temperature: '3°C',
      fefoRecommended: true
    }
  ];

  const filterOptions = [
    { value: 'all', label: 'All Orders' },
    { value: 'urgent', label: 'Urgent Priority' },
    { value: 'pending', label: 'Pending Assignment' },
    { value: 'ready', label: 'Ready to Dispatch' }
  ];

  const handleSelectBatch = (batchId) => {
    setSelectedBatches(prev => 
      prev?.includes(batchId) 
        ? prev?.filter(id => id !== batchId)
        : [...prev, batchId]
    );
  };

  const handleAssignBatches = (order) => {
    setSelectedOrder(order);
    setIsAssignmentModalOpen(true);
  };

  const handleViewDetails = (order) => {
    console.log('View order details:', order);
  };

  const handleConfirmAssignment = (assignmentData) => {
    console.log('Assignment confirmed:', assignmentData);
    setIsAssignmentModalOpen(false);
    setSelectedOrder(null);
  };

  const handleResolveViolation = (violation) => {
    console.log('Resolving FEFO violation:', violation);
  };

  const handleGenerateLabels = () => {
    console.log('Generating dispatch labels for selected batches:', selectedBatches);
  };

  const handleConfirmDispatch = () => {
    console.log('Confirming dispatch for selected batches:', selectedBatches);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-4 md:px-6 lg:px-8 py-6 md:py-8 max-w-[1920px] mx-auto">
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-2">
                Dispatch Control Panel
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                FEFO-based order fulfillment and batch management
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                iconName="Download"
                iconPosition="left"
                size="default"
              >
                Export Report
              </Button>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                size="default"
              >
                New Order
              </Button>
            </div>
          </div>

          <DispatchSummaryPanel stats={dispatchStats} />
        </div>

        {fefoViolations?.length > 0 && (
          <div className="mb-6 md:mb-8">
            <FEFOComplianceAlert 
              violations={fefoViolations} 
              onResolve={handleResolveViolation}
            />
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-card border border-border rounded-lg p-4 md:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2">
                  <Icon name="FileText" size={20} />
                  Pending Orders
                </h2>
                <div className="w-full sm:w-64">
                  <Select
                    options={filterOptions}
                    value={selectedFilter}
                    onChange={setSelectedFilter}
                    placeholder="Filter orders"
                  />
                </div>
              </div>

              <div className="space-y-4">
                {pendingOrders?.map((order) => (
                  <OrderCard
                    key={order?.orderId}
                    order={order}
                    onAssignBatches={handleAssignBatches}
                    onViewDetails={handleViewDetails}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-lg p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                <Icon name="Package" size={20} />
                Available Inventory
              </h2>

              <div className="mb-4 p-3 bg-primary/10 border border-primary/20 rounded-md">
                <div className="flex items-start gap-2">
                  <Icon name="Info" size={16} className="text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-xs md:text-sm text-primary">
                    Batches marked with <span className="font-semibold">FEFO</span> are recommended for dispatch based on expiry dates
                  </p>
                </div>
              </div>

              <BatchInventoryList
                batches={availableBatches}
                onSelectBatch={handleSelectBatch}
                selectedBatches={selectedBatches}
              />

              {selectedBatches?.length > 0 && (
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-medium text-foreground">
                      {selectedBatches?.length} batch{selectedBatches?.length > 1 ? 'es' : ''} selected
                    </p>
                    <button
                      onClick={() => setSelectedBatches([])}
                      className="text-sm text-primary hover:text-primary/80 transition-smooth"
                    >
                      Clear selection
                    </button>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Button
                      variant="outline"
                      iconName="Printer"
                      iconPosition="left"
                      onClick={handleGenerateLabels}
                      fullWidth
                    >
                      Generate Labels
                    </Button>
                    <Button
                      variant="default"
                      iconName="Truck"
                      iconPosition="left"
                      onClick={handleConfirmDispatch}
                      fullWidth
                    >
                      Confirm Dispatch
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <BatchAssignmentModal
        isOpen={isAssignmentModalOpen}
        onClose={() => {
          setIsAssignmentModalOpen(false);
          setSelectedOrder(null);
        }}
        order={selectedOrder}
        availableBatches={availableBatches}
        onConfirmAssignment={handleConfirmAssignment}
      />
    </div>
  );
};

export default DispatchControlPanel;