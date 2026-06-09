import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import MaterialIssueForm from './components/MaterialIssueForm';
import InventoryPanel from './components/InventoryPanel';
import IssuedMaterialsList from './components/IssuedMaterialsList';
import FEFOComplianceAlert from './components/FEFOComplianceAlert';
import StockLevelIndicator from './components/StockLevelIndicator';

const RawMaterialIssueTracking = () => {
  const [issuedMaterials, setIssuedMaterials] = useState([
  {
    id: 1,
    batchNumber: 'CK-2401-156',
    materialName: 'Chicken Breast',
    lotNumber: 'LOT-2401-089',
    quantity: '25.5',
    storageLocationLabel: 'Cold Storage 1',
    issuedAt: '2026-01-18T14:30:00',
    notes: 'Quality checked - Grade A'
  },
  {
    id: 2,
    batchNumber: 'CK-2401-157',
    materialName: 'Basmati Rice',
    lotNumber: 'LOT-2401-102',
    quantity: '50.0',
    storageLocationLabel: 'Dry Storage A',
    issuedAt: '2026-01-18T15:15:00',
    notes: ''
  }]
  );

  const [fefoViolations, setFefoViolations] = useState([
  {
    id: 1,
    severity: 'critical',
    title: 'FEFO Violation Detected',
    message: 'Attempting to use newer stock while older inventory exists. FEFO compliance requires using oldest stock first.',
    olderLot: 'LOT-2401-078',
    olderExpiry: '2026-01-22',
    attemptedLot: 'LOT-2401-089',
    attemptedExpiry: '2026-01-28'
  }]
  );

  const batches = [
  { value: 'CK-2401-156', label: 'CK-2401-156 - Chicken Tikka Masala' },
  { value: 'CK-2401-157', label: 'CK-2401-157 - Vegetable Biryani' },
  { value: 'CK-2401-158', label: 'CK-2401-158 - Butter Chicken' },
  { value: 'CK-2401-159', label: 'CK-2401-159 - Dal Makhani' }];


  const materials = [
  { value: 'chicken-breast', label: 'Chicken Breast' },
  { value: 'basmati-rice', label: 'Basmati Rice' },
  { value: 'tomatoes', label: 'Tomatoes' },
  { value: 'onions', label: 'Onions' },
  { value: 'ginger-garlic', label: 'Ginger Garlic Paste' },
  { value: 'cream', label: 'Heavy Cream' },
  { value: 'butter', label: 'Butter' },
  { value: 'spices-mix', label: 'Spice Mix' },
  { value: 'oil', label: 'Cooking Oil' },
  { value: 'salt', label: 'Salt' }];


  const inventory = [
  {
    id: 1,
    name: 'Chicken Breast',
    lotNumber: 'LOT-2401-078',
    currentStock: 45.5,
    minimumStock: 50,
    unit: 'kg',
    expiryDate: '2026-01-22',
    storageLocation: 'cold-storage-1',
    storageLocationLabel: 'Cold Storage 1',
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c39b6a83-1764693955968.png",
    imageAlt: 'Fresh raw chicken breast pieces on white cutting board in commercial kitchen'
  },
  {
    id: 2,
    name: 'Basmati Rice',
    lotNumber: 'LOT-2401-102',
    currentStock: 125.0,
    minimumStock: 100,
    unit: 'kg',
    expiryDate: '2026-03-15',
    storageLocation: 'dry-storage-a',
    storageLocationLabel: 'Dry Storage A',
    image: "https://images.unsplash.com/photo-1586201375761-83865001e31c",
    imageAlt: 'White basmati rice grains in large storage container in dry warehouse'
  },
  {
    id: 3,
    name: 'Tomatoes',
    lotNumber: 'LOT-2401-115',
    currentStock: 30.0,
    minimumStock: 40,
    unit: 'kg',
    expiryDate: '2026-01-20',
    storageLocation: 'cold-storage-2',
    storageLocationLabel: 'Cold Storage 2',
    image: "https://images.unsplash.com/photo-1583738163273-242ee8c1c427",
    imageAlt: 'Fresh red tomatoes in plastic crates stacked in cold storage facility'
  },
  {
    id: 4,
    name: 'Heavy Cream',
    lotNumber: 'LOT-2401-089',
    currentStock: 15.5,
    minimumStock: 20,
    unit: 'L',
    expiryDate: '2026-01-25',
    storageLocation: 'cold-storage-1',
    storageLocationLabel: 'Cold Storage 1',
    image: "https://images.unsplash.com/photo-1429611285236-4ba5d2c2766a",
    imageAlt: 'White heavy cream in sealed plastic containers on refrigerated shelf'
  },
  {
    id: 5,
    name: 'Ginger Garlic Paste',
    lotNumber: 'LOT-2401-098',
    currentStock: 8.0,
    minimumStock: 15,
    unit: 'kg',
    expiryDate: '2026-02-10',
    storageLocation: 'cold-storage-2',
    storageLocationLabel: 'Cold Storage 2',
    image: "https://images.unsplash.com/photo-1533023381427-11a50e08be3b",
    imageAlt: 'Fresh ginger garlic paste in sealed glass jars on stainless steel shelf'
  }];


  const stockSummary = [
  {
    category: 'Critical',
    status: 'critical',
    count: 3,
    totalQuantity: '53.5'
  },
  {
    category: 'Low Stock',
    status: 'low',
    count: 5,
    totalQuantity: '142.0'
  },
  {
    category: 'Adequate',
    status: 'adequate',
    count: 12,
    totalQuantity: '485.5'
  },
  {
    category: 'Expiring Soon',
    status: 'warning',
    count: 4,
    totalQuantity: '78.0'
  }];


  const handleIssueMaterial = (formData) => {
    const selectedMaterial = materials?.find((m) => m?.value === formData?.materialId);
    const selectedBatch = batches?.find((b) => b?.value === formData?.batchId);

    const newIssue = {
      id: issuedMaterials?.length + 1,
      batchNumber: formData?.batchId,
      materialName: selectedMaterial?.label || 'Unknown Material',
      lotNumber: formData?.lotNumber,
      quantity: formData?.quantity,
      storageLocationLabel: formData?.storageLocation?.split('-')?.map((word) =>
      word?.charAt(0)?.toUpperCase() + word?.slice(1)
      )?.join(' '),
      issuedAt: new Date()?.toISOString(),
      notes: formData?.notes
    };

    setIssuedMaterials((prev) => [newIssue, ...prev]);
  };

  const handleSelectMaterial = (material) => {
    console.log('Selected material for issue:', material);
  };

  const handlePrintReceipt = (item) => {
    console.log('Printing receipt for:', item);
  };

  const handleResolveViolation = (violationId, action) => {
    setFefoViolations((prev) => prev?.filter((v) => v?.id !== violationId));
    console.log(`Resolved violation ${violationId} with action: ${action}`);
  };

  return (
    <>
      <Helmet>
        <title>Raw Material Issue Tracking - CentralKitchen</title>
        <meta
          name="description"
          content="Track ingredient usage with complete lot number traceability and FEFO compliance enforcement for commercial kitchen operations" />

      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="px-4 md:px-6 lg:px-8 py-6 md:py-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-6 md:mb-8">
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Raw Material Issue Tracking
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Track ingredient usage with complete lot number traceability and FEFO compliance
              </p>
            </div>

            {fefoViolations?.length > 0 &&
            <div className="mb-6">
                <FEFOComplianceAlert
                violations={fefoViolations}
                onResolve={handleResolveViolation} />

              </div>
            }

            <div className="mb-6">
              <StockLevelIndicator stockSummary={stockSummary} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              <MaterialIssueForm
                onIssue={handleIssueMaterial}
                batches={batches}
                materials={materials} />


              <InventoryPanel
                inventory={inventory}
                onSelectMaterial={handleSelectMaterial} />

            </div>

            <IssuedMaterialsList
              issuedMaterials={issuedMaterials}
              onPrintReceipt={handlePrintReceipt} />

          </div>
        </main>
      </div>
    </>);

};

export default RawMaterialIssueTracking;