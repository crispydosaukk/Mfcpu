import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import BatchCreationForm from './components/BatchCreationForm';
import ExistingStockAlert from './components/ExistingStockAlert';
import PlannedBatchesList from './components/PlannedBatchesList';
import ProductionMetrics from './components/ProductionMetrics';
import QuickActions from './components/QuickActions';

const ProductionPlanningDashboard = () => {
  const navigate = useNavigate();

  const [plannedBatches, setPlannedBatches] = useState([
  {
    batchNumber: 'CK-202601-145',
    product: 'chicken-tikka-masala',
    quantity: '50',
    unit: 'kg',
    productionDate: '2026-01-18T08:00:00',
    expiryDate: '2026-01-21T23:59:59',
    shelfLife: '3',
    assignedChef: 'sarah-martinez',
    assignedStation: 'station-2',
    status: 'scheduled',
    notes: 'High demand expected for weekend orders',
    createdAt: '2026-01-18T06:30:00'
  },
  {
    batchNumber: 'CK-202601-146',
    product: 'vegetable-biryani',
    quantity: '75',
    unit: 'kg',
    productionDate: '2026-01-18T10:00:00',
    expiryDate: '2026-01-20T23:59:59',
    shelfLife: '2',
    assignedChef: 'james-chen',
    assignedStation: 'station-1',
    status: 'planned',
    notes: 'Vegetarian option for corporate catering',
    createdAt: '2026-01-18T07:15:00'
  },
  {
    batchNumber: 'CK-202601-147',
    product: 'butter-chicken',
    quantity: '60',
    unit: 'kg',
    productionDate: '2026-01-18T14:00:00',
    expiryDate: '2026-01-21T23:59:59',
    shelfLife: '3',
    assignedChef: 'maria-garcia',
    assignedStation: 'station-3',
    status: 'in_progress',
    notes: 'Premium quality for restaurant chain order',
    createdAt: '2026-01-18T08:00:00'
  }]
  );

  const [existingStock] = useState([
  {
    id: 1,
    product: 'Paneer Tikka',
    batchNumber: 'CK-202601-132',
    quantity: '35',
    unit: 'kg',
    productionDate: '2026-01-17T08:00:00',
    expiryDate: '2026-01-19T23:59:59',
    temperature: '38°F',
    location: 'Cold Storage Unit 2',
    storageType: 'Refrigerated',
    producedBy: 'David Kumar',
    lastChecked: '2026-01-18T19:30:00',
    image: "https://images.unsplash.com/photo-1630415392674-ddad60850589",
    imageAlt: 'Grilled paneer tikka cubes with char marks on white plate garnished with fresh coriander and lemon wedges'
  },
  {
    id: 2,
    product: 'Dal Makhani',
    batchNumber: 'CK-202601-138',
    quantity: '42',
    unit: 'kg',
    productionDate: '2026-01-16T10:00:00',
    expiryDate: '2026-01-20T23:59:59',
    temperature: '36°F',
    location: 'Cold Storage Unit 1',
    storageType: 'Refrigerated',
    producedBy: 'Sarah Martinez',
    lastChecked: '2026-01-18T20:00:00',
    image: "https://images.unsplash.com/photo-1680359869925-1efb91d82159",
    imageAlt: 'Creamy black lentil dal makhani in silver serving bowl with butter swirl on top and naan bread on side'
  },
  {
    id: 3,
    product: 'Lamb Rogan Josh',
    batchNumber: 'CK-202601-141',
    quantity: '28',
    unit: 'kg',
    productionDate: '2026-01-17T14:00:00',
    expiryDate: '2026-01-20T23:59:59',
    temperature: '37°F',
    location: 'Cold Storage Unit 3',
    storageType: 'Refrigerated',
    producedBy: 'James Chen',
    lastChecked: '2026-01-18T19:45:00',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_104a392b1-1764666801741.png",
    imageAlt: 'Rich red lamb rogan josh curry with tender meat pieces in traditional copper serving dish with aromatic spices visible'
  }]
  );

  const [metrics] = useState({
    totalBatches: 24,
    activeProduction: 8,
    plannedQuantity: 485,
    expiringSoon: 5
  });

  const handleBatchCreate = (newBatch) => {
    setPlannedBatches((prev) => [newBatch, ...prev]);
  };

  const handleBatchAction = (batchNumber, action) => {
    switch (action) {
      case 'start':navigate('/production-stage-monitor');
        break;
      case 'edit':console.log('Edit batch:', batchNumber);
        break;
      case 'duplicate':
        const batchToDuplicate = plannedBatches?.find((b) => b?.batchNumber === batchNumber);
        if (batchToDuplicate) {
          const duplicatedBatch = {
            ...batchToDuplicate,
            batchNumber: `CK-${new Date()?.getFullYear()}${(new Date()?.getMonth() + 1)?.toString()?.padStart(2, '0')}-${Math.floor(Math.random() * 900 + 100)}`,
            status: 'planned',
            createdAt: new Date()?.toISOString()
          };
          setPlannedBatches((prev) => [duplicatedBatch, ...prev]);
        }
        break;
      case 'delete':
        setPlannedBatches((prev) => prev?.filter((b) => b?.batchNumber !== batchNumber));
        break;
      default:
        break;
    }
  };

  const handleQuickAction = (path) => {
    navigate(path);
  };

  return (
    <>
      <Helmet>
        <title>Production Planning Dashboard - CentralKitchen</title>
        <meta name="description" content="Plan and manage daily kitchen production batches with automated calculations and FEFO inventory tracking" />
      </Helmet>

      <Header />

      <main className="min-h-screen bg-background">
        <div className="max-w-[1920px] mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="mb-6 md:mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-semibold text-foreground mb-2">
              Production Planning Dashboard
            </h1>
            <p className="text-sm md:text-base text-muted-foreground">
              Create batches, manage inventory, and schedule daily production operations
            </p>
          </div>

          <div className="space-y-6 md:space-y-8">
            <ProductionMetrics metrics={metrics} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
              <div className="lg:col-span-2 space-y-6 md:space-y-8">
                <BatchCreationForm
                  onBatchCreate={handleBatchCreate}
                  existingStock={existingStock} />

                
                <PlannedBatchesList
                  batches={plannedBatches}
                  onBatchAction={handleBatchAction} />

              </div>

              <div className="space-y-6 md:space-y-8">
                <ExistingStockAlert stockItems={existingStock} />
                
                <QuickActions onActionClick={handleQuickAction} />
              </div>
            </div>
          </div>
        </div>
      </main>
    </>);

};

export default ProductionPlanningDashboard;