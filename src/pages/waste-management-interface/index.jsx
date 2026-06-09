import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import WasteRecordingForm from './components/WasteRecordingForm';
import CostImpactPanel from './components/CostImpactPanel';
import WasteHistoryList from './components/WasteHistoryList';
import WasteAlertBanner from './components/WasteAlertBanner';

const WasteManagementInterface = () => {
  const [wasteRecords, setWasteRecords] = useState([
    {
      id: 1,
      wasteType: 'spoilage',
      wasteTypeLabel: 'Spoilage',
      batchNumber: 'CK-2401-156',
      productName: 'Chicken Tikka Masala',
      quantity: '5.5',
      unit: 'kg',
      unitCost: 12.50,
      totalCost: 68.75,
      staffMember: 'Sarah Martinez',
      staffId: 'sarah-martinez',
      reasonCode: 'temperature-abuse',
      reasonLabel: 'Temperature Abuse',
      description: 'Product left outside cold storage for extended period',
      photoEvidence: true,
      recordedAt: '2026-01-18T14:30:00',
      recordedBy: 'John Chen'
    },
    {
      id: 2,
      wasteType: 'spillage',
      wasteTypeLabel: 'Spillage',
      batchNumber: 'CK-2401-157',
      productName: 'Vegetable Biryani',
      quantity: '3.2',
      unit: 'kg',
      unitCost: 8.75,
      totalCost: 28.00,
      staffMember: 'Maria Garcia',
      staffId: 'maria-garcia',
      reasonCode: 'handling-error',
      reasonLabel: 'Handling Error',
      description: 'Container dropped during transfer',
      photoEvidence: false,
      recordedAt: '2026-01-18T16:45:00',
      recordedBy: 'David Kumar'
    }
  ]);

  const [highCostAlerts, setHighCostAlerts] = useState([
    {
      id: 1,
      severity: 'warning',
      title: 'High Cost Waste Incident',
      message: 'Waste record exceeds $50 threshold. Management review required.',
      wasteId: 1,
      amount: 68.75
    }
  ]);

  const batches = [
    { value: 'CK-2401-156', label: 'CK-2401-156 - Chicken Tikka Masala', unitCost: 12.50, unit: 'kg' },
    { value: 'CK-2401-157', label: 'CK-2401-157 - Vegetable Biryani', unitCost: 8.75, unit: 'kg' },
    { value: 'CK-2401-158', label: 'CK-2401-158 - Butter Chicken', unitCost: 15.00, unit: 'kg' },
    { value: 'CK-2401-159', label: 'CK-2401-159 - Paneer Tikka', unitCost: 10.25, unit: 'kg' },
    { value: 'CK-2401-160', label: 'CK-2401-160 - Dal Makhani', unitCost: 6.50, unit: 'kg' },
    { value: 'CK-2401-161', label: 'CK-2401-161 - Lamb Rogan Josh', unitCost: 18.75, unit: 'kg' }
  ];

  const handleWasteRecord = (wasteData) => {
    const selectedBatch = batches?.find(b => b?.value === wasteData?.batchNumber);
    const totalCost = parseFloat(wasteData?.quantity) * (selectedBatch?.unitCost || 0);
    
    const newRecord = {
      id: wasteRecords?.length + 1,
      ...wasteData,
      totalCost: totalCost,
      unitCost: selectedBatch?.unitCost || 0,
      unit: selectedBatch?.unit || 'kg',
      recordedAt: new Date()?.toISOString(),
      recordedBy: 'Current User'
    };

    setWasteRecords(prev => [newRecord, ...prev]);

    // Check for high cost alert
    if (totalCost > 50) {
      setHighCostAlerts(prev => [{
        id: prev?.length + 1,
        severity: 'warning',
        title: 'High Cost Waste Incident',
        message: `Waste record exceeds $50 threshold. Management review required.`,
        wasteId: newRecord?.id,
        amount: totalCost
      }, ...prev]);
    }
  };

  const handleDismissAlert = (alertId) => {
    setHighCostAlerts(prev => prev?.filter(alert => alert?.id !== alertId));
  };

  const handleGenerateReport = () => {
    const reportData = {
      totalRecords: wasteRecords?.length,
      totalCost: wasteRecords?.reduce((sum, record) => sum + record?.totalCost, 0),
      byType: {
        spoilage: wasteRecords?.filter(r => r?.wasteType === 'spoilage')?.length,
        spillage: wasteRecords?.filter(r => r?.wasteType === 'spillage')?.length,
        leftovers: wasteRecords?.filter(r => r?.wasteType === 'leftovers')?.length
      },
      dateRange: {
        from: new Date()?.toISOString()?.split('T')?.[0],
        to: new Date()?.toISOString()?.split('T')?.[0]
      }
    };
    
    console.log('Waste Report Generated:', reportData);
    alert(`Waste Report Generated\n\nTotal Records: ${reportData?.totalRecords}\nTotal Cost: $${reportData?.totalCost?.toFixed(2)}\n\nSpoilage: ${reportData?.byType?.spoilage}\nSpillage: ${reportData?.byType?.spillage}\nLeftovers: ${reportData?.byType?.leftovers}`);
  };

  const calculateTotalWasteCost = () => {
    return wasteRecords?.reduce((sum, record) => sum + record?.totalCost, 0);
  };

  return (
    <>
      <Helmet>
        <title>Waste Management Interface | CentralKitchen</title>
        <meta name="description" content="Record and track waste incidents including spoilage, spillage, and leftovers with complete batch traceability and cost impact analysis for HACCP compliance" />
      </Helmet>
      <Header />
      <main className="min-h-screen bg-background pt-16">
        <div className="container mx-auto px-4 py-6 max-w-7xl">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground flex items-center gap-3">
                  <Icon name="Trash2" size={32} />
                  Waste Management Interface
                </h1>
                <p className="text-muted-foreground mt-2">
                  Record waste incidents with batch linkage and cost impact for HACCP audit trail
                </p>
              </div>
              <Button
                variant="outline"
                iconName="FileText"
                iconPosition="left"
                onClick={handleGenerateReport}
              >
                Generate Waste Report
              </Button>
            </div>
          </div>

          {/* Alert Banner */}
          {highCostAlerts?.length > 0 && (
            <div className="mb-6">
              <WasteAlertBanner
                alerts={highCostAlerts}
                onDismiss={handleDismissAlert}
              />
            </div>
          )}

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Waste Recording Form - Left Column */}
            <div className="lg:col-span-2">
              <WasteRecordingForm
                onWasteRecord={handleWasteRecord}
                batches={batches}
              />
            </div>

            {/* Cost Impact Panel - Right Column */}
            <div className="lg:col-span-1">
              <CostImpactPanel
                totalWasteCost={calculateTotalWasteCost()}
                wasteRecords={wasteRecords}
              />
            </div>
          </div>

          {/* Waste History List */}
          <div className="mt-6">
            <WasteHistoryList wasteRecords={wasteRecords} />
          </div>
        </div>
      </main>
    </>
  );
};

export default WasteManagementInterface;