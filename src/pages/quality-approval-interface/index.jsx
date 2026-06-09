import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import BatchDetailsCard from './components/BatchDetailsCard';
import ProductionHistoryTimeline from './components/ProductionHistoryTimeline';
import TemperatureLogsTable from './components/TemperatureLogsTable';
import InspectionChecklist from './components/InspectionChecklist';
import TraceabilityInformation from './components/TraceabilityInformation';
import ApprovalActionsPanel from './components/ApprovalActionsPanel';

const QualityApprovalInterface = () => {
  const navigate = useNavigate();
  const [isChecklistComplete, setIsChecklistComplete] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [approvalStatus, setApprovalStatus] = useState(null);

  const batchData = {
    batchId: 'CK-2401-156',
    productName: 'Chicken Tikka Masala',
    productImage: "https://images.unsplash.com/photo-1657205937641-01d8c906274f",
    productImageAlt: 'Delicious chicken tikka masala curry in traditional copper serving bowl with vibrant orange-red sauce and garnished with fresh cilantro on dark wooden table',
    quantity: '50 kg',
    productionDate: '2026-01-18T14:30:00',
    expiryDate: '2026-01-21T14:30:00',
    productionManager: 'Michael Chen',
    productionLine: 'Line A - Station 2',
    storageTemperature: '2°C - 4°C',
    status: 'pending_approval'
  };

  const productionStages = [
  {
    stageName: 'Material Issue',
    startTime: '2026-01-18T14:30:00',
    endTime: '2026-01-18T14:45:00',
    assignedStaff: 'Robert Johnson',
    duration: '15 minutes',
    status: 'completed',
    notes: 'All materials issued with proper lot tracking'
  },
  {
    stageName: 'Preparation',
    startTime: '2026-01-18T14:45:00',
    endTime: '2026-01-18T15:30:00',
    assignedStaff: 'Maria Garcia',
    duration: '45 minutes',
    status: 'completed',
    temperature: 'Ambient (22°C)',
    notes: 'Vegetables chopped, chicken marinated as per recipe'
  },
  {
    stageName: 'Cooking',
    startTime: '2026-01-18T15:30:00',
    endTime: '2026-01-18T16:45:00',
    assignedStaff: 'David Lee',
    duration: '1 hour 15 minutes',
    status: 'completed',
    temperature: '165°F (74°C)',
    notes: 'Core temperature reached and maintained',
    issues: ['Initial temperature reading showed 160°F - extended cooking time by 5 minutes']
  },
  {
    stageName: 'Chilling',
    startTime: '2026-01-18T16:45:00',
    endTime: '2026-01-18T18:15:00',
    assignedStaff: 'Jennifer Smith',
    duration: '1 hour 30 minutes',
    status: 'completed',
    temperature: '40°F (4°C)',
    notes: 'Rapid chilling completed within 90 minutes'
  },
  {
    stageName: 'Packing',
    startTime: '2026-01-18T18:15:00',
    endTime: '2026-01-18T18:45:00',
    assignedStaff: 'Thomas Brown',
    duration: '30 minutes',
    status: 'completed',
    notes: 'QR labels generated and applied to all containers'
  },
  {
    stageName: 'Quality Check',
    startTime: '2026-01-18T18:45:00',
    endTime: '2026-01-18T19:00:00',
    assignedStaff: 'Sarah Martinez',
    duration: '15 minutes',
    status: 'in_progress',
    notes: 'Awaiting final approval'
  }];


  const temperatureLogs = [
  {
    timestamp: '2026-01-18T15:30:00',
    stage: 'Cooking Start',
    temperature: '165°F (74°C)',
    requiredRange: '165°F - 175°F',
    isCompliant: true,
    recordedBy: 'David Lee'
  },
  {
    timestamp: '2026-01-18T16:00:00',
    stage: 'Cooking Mid',
    temperature: '170°F (77°C)',
    requiredRange: '165°F - 175°F',
    isCompliant: true,
    recordedBy: 'David Lee'
  },
  {
    timestamp: '2026-01-18T16:30:00',
    stage: 'Cooking End',
    temperature: '168°F (76°C)',
    requiredRange: '165°F - 175°F',
    isCompliant: true,
    recordedBy: 'David Lee'
  },
  {
    timestamp: '2026-01-18T16:45:00',
    stage: 'Chilling Start',
    temperature: '140°F (60°C)',
    requiredRange: '< 140°F',
    isCompliant: true,
    recordedBy: 'Jennifer Smith'
  },
  {
    timestamp: '2026-01-18T17:15:00',
    stage: 'Chilling Mid',
    temperature: '70°F (21°C)',
    requiredRange: '< 70°F',
    isCompliant: true,
    recordedBy: 'Jennifer Smith'
  },
  {
    timestamp: '2026-01-18T18:15:00',
    stage: 'Chilling End',
    temperature: '40°F (4°C)',
    requiredRange: '< 41°F',
    isCompliant: true,
    recordedBy: 'Jennifer Smith'
  },
  {
    timestamp: '2026-01-18T18:45:00',
    stage: 'Storage',
    temperature: '38°F (3°C)',
    requiredRange: '32°F - 40°F',
    isCompliant: true,
    recordedBy: 'Thomas Brown'
  }];


  const traceabilityData = {
    rawMaterials: [
    { name: 'Chicken Breast', lotNumber: 'LOT-CH-2401-089', quantity: '30 kg', supplier: 'Premium Poultry Co.' },
    { name: 'Tomato Puree', lotNumber: 'LOT-TP-2401-156', quantity: '8 kg', supplier: 'Fresh Farms Ltd.' },
    { name: 'Heavy Cream', lotNumber: 'LOT-CR-2401-234', quantity: '5 L', supplier: 'Dairy Best Inc.' },
    { name: 'Tikka Masala Spice Mix', lotNumber: 'LOT-SP-2401-067', quantity: '2 kg', supplier: 'Spice Masters' },
    { name: 'Onions', lotNumber: 'LOT-ON-2401-445', quantity: '3 kg', supplier: 'Fresh Farms Ltd.' },
    { name: 'Garlic', lotNumber: 'LOT-GA-2401-223', quantity: '500 g', supplier: 'Fresh Farms Ltd.' }],

    staffAccountability: [
    { name: 'Robert Johnson', role: 'Store Keeper', stage: 'Material Issue' },
    { name: 'Maria Garcia', role: 'Prep Cook', stage: 'Preparation' },
    { name: 'David Lee', role: 'Head Cook', stage: 'Cooking' },
    { name: 'Jennifer Smith', role: 'Production Staff', stage: 'Chilling' },
    { name: 'Thomas Brown', role: 'Packing Staff', stage: 'Packing' },
    { name: 'Sarah Martinez', role: 'Kitchen Manager', stage: 'Quality Check' }],

    timeline: {
      startTime: '2026-01-18T14:30:00',
      endTime: '2026-01-18T19:00:00',
      totalDuration: '4 hours 30 minutes'
    },
    equipmentUsed: [
    'Industrial Stove #3',
    'Blast Chiller #2',
    'Vacuum Sealer #1',
    'Digital Scale #4',
    'Temperature Probe #7',
    'QR Label Printer #2']

  };

  const handleApprove = (approvalData) => {
    setApprovalStatus('approved');
    setShowSuccessModal(true);
    console.log('Batch approved:', { batchId: batchData?.batchId, ...approvalData });
  };

  const handleReject = (rejectionData) => {
    setApprovalStatus('rejected');
    setShowSuccessModal(true);
    console.log('Batch rejected:', { batchId: batchData?.batchId, ...rejectionData });
  };

  const handleModalClose = () => {
    setShowSuccessModal(false);
    if (approvalStatus === 'approved') {
      navigate('/stock-management-dashboard');
    } else {
      navigate('/production-stage-monitor');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="px-4 md:px-6 lg:px-8 py-6 md:py-8 max-w-[1600px] mx-auto">
        <div className="mb-6 md:mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 md:gap-4 mb-3">
            <div>
              <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                Quality Approval Interface
              </h1>
              <p className="text-sm md:text-base text-muted-foreground">
                Conduct final inspection and authorize batch completion
              </p>
            </div>
            <Button
              variant="outline"
              iconName="ArrowLeft"
              onClick={() => navigate('/production-stage-monitor')}>

              Back to Production
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            <BatchDetailsCard batch={batchData} />
            <ProductionHistoryTimeline stages={productionStages} />
            <TemperatureLogsTable logs={temperatureLogs} />
            <InspectionChecklist onChecklistComplete={setIsChecklistComplete} />
            <TraceabilityInformation traceabilityData={traceabilityData} />
          </div>

          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-20 space-y-4 md:space-y-6">
              <ApprovalActionsPanel
                isChecklistComplete={isChecklistComplete}
                onApprove={handleApprove}
                onReject={handleReject}
                batchId={batchData?.batchId} />


              <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
                <h3 className="text-base md:text-lg font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                  <Icon name="Link" size={20} />
                  Quick Actions
                </h3>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    iconName="FileText"
                    fullWidth
                    onClick={() => window.print()}>

                    Print Report
                  </Button>
                  <Button
                    variant="outline"
                    iconName="Download"
                    fullWidth>

                    Export Data
                  </Button>
                  <Button
                    variant="outline"
                    iconName="AlertTriangle"
                    fullWidth>

                    Report Issue
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      {showSuccessModal &&
      <>
          <div
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-200"
          onClick={handleModalClose} />

          <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-lg shadow-2xl w-full max-w-md">
              <div className={`p-6 border-b border-border ${approvalStatus === 'approved' ? 'bg-success/10' : 'bg-error/10'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${approvalStatus === 'approved' ? 'bg-success text-success-foreground' : 'bg-error text-error-foreground'}`}>
                    <Icon name={approvalStatus === 'approved' ? 'CheckCircle' : 'XCircle'} size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-heading font-semibold text-foreground">
                      {approvalStatus === 'approved' ? 'Batch Approved' : 'Batch Rejected'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Batch ID: {batchData?.batchId}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <p className="text-base text-foreground">
                  {approvalStatus === 'approved' ? 'The batch has been successfully approved and is ready for stock management. Dispatch teams have been notified.' : 'The batch has been rejected and sent back to production for corrective actions. Production team has been notified.'
                }
                </p>
                
                <div className="bg-background border border-border rounded-lg p-4 space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Status:</span>
                    <span className={`font-semibold ${approvalStatus === 'approved' ? 'text-success' : 'text-error'}`}>
                      {approvalStatus === 'approved' ? 'APPROVED' : 'REJECTED'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Timestamp:</span>
                    <span className="font-mono text-foreground">
                      {new Date()?.toLocaleString('en-US', {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Approver:</span>
                    <span className="text-foreground">Sarah Martinez</span>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-border">
                <Button
                variant={approvalStatus === 'approved' ? 'success' : 'default'}
                onClick={handleModalClose}
                fullWidth>

                  {approvalStatus === 'approved' ? 'Go to Stock Management' : 'Back to Production'}
                </Button>
              </div>
            </div>
          </div>
        </>
      }
    </div>);

};

export default QualityApprovalInterface;