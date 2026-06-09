import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import StageCard from './components/StageCard';
import IssueRecordModal from './components/IssueRecordModal';
import StageFilterBar from './components/StageFilterBar';
import ComplianceAlertBanner from './components/ComplianceAlertBanner';
import QuickStatsPanel from './components/QuickStatsPanel';

const ProductionStageMonitor = () => {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState('all');
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [selectedBatchForIssue, setSelectedBatchForIssue] = useState(null);
  const [batches, setBatches] = useState([
    {
      batchId: 'CK-2401-156',
      productName: 'Chicken Tikka Masala',
      quantity: '50 kg',
      currentStage: 'cook',
      stageStartTime: '2026-01-18T18:45:00',
      currentTemperature: '185',
      assignedStaff: 'John Martinez',
      station: 'Cook Station 2',
      targetTemperature: '165-212°F',
      status: 'active'
    },
    {
      batchId: 'CK-2401-157',
      productName: 'Vegetable Biryani',
      quantity: '75 kg',
      currentStage: 'prep',
      stageStartTime: '2026-01-18T19:15:00',
      currentTemperature: null,
      assignedStaff: 'Maria Garcia',
      station: 'Prep Station 1',
      targetTemperature: 'N/A',
      status: 'active'
    },
    {
      batchId: 'CK-2401-158',
      productName: 'Butter Chicken',
      quantity: '60 kg',
      currentStage: 'chill',
      stageStartTime: '2026-01-18T17:30:00',
      currentTemperature: '38',
      assignedStaff: 'David Chen',
      station: 'Chill Unit 3',
      targetTemperature: '32-40°F',
      status: 'active'
    },
    {
      batchId: 'CK-2401-159',
      productName: 'Paneer Tikka',
      quantity: '40 kg',
      currentStage: 'cook',
      stageStartTime: '2026-01-18T19:00:00',
      currentTemperature: '220',
      assignedStaff: 'Sarah Johnson',
      station: 'Cook Station 1',
      targetTemperature: '165-212°F',
      status: 'active'
    },
    {
      batchId: 'CK-2401-160',
      productName: 'Dal Makhani',
      quantity: '55 kg',
      currentStage: 'pack',
      stageStartTime: '2026-01-18T16:45:00',
      currentTemperature: '36',
      assignedStaff: 'Ahmed Hassan',
      station: 'Pack Station 2',
      targetTemperature: '32-40°F',
      status: 'active'
    },
    {
      batchId: 'CK-2401-161',
      productName: 'Lamb Rogan Josh',
      quantity: '45 kg',
      currentStage: 'prep',
      stageStartTime: '2026-01-18T19:30:00',
      currentTemperature: null,
      assignedStaff: 'Maria Garcia',
      station: 'Prep Station 3',
      targetTemperature: 'N/A',
      status: 'active'
    }
  ]);

  const getComplianceStatus = (temp, stage) => {
    if (!temp) return 'pending';
    
    const ranges = {
      cook: { min: 165, max: 212 },
      chill: { min: 32, max: 40 }
    };

    if (!ranges?.[stage]) return 'compliant';

    const tempValue = parseFloat(temp);
    if (tempValue >= ranges?.[stage]?.min && tempValue <= ranges?.[stage]?.max) {
      return 'compliant';
    }
    return 'violation';
  };

  const violations = batches?.filter(batch => 
    getComplianceStatus(batch?.currentTemperature, batch?.currentStage) === 'violation'
  );

  const stageCounts = {
    all: batches?.length,
    prep: batches?.filter(b => b?.currentStage === 'prep')?.length,
    cook: batches?.filter(b => b?.currentStage === 'cook')?.length,
    chill: batches?.filter(b => b?.currentStage === 'chill')?.length,
    pack: batches?.filter(b => b?.currentStage === 'pack')?.length
  };

  const stats = {
    activeBatches: batches?.length,
    onSchedule: batches?.filter(b => getComplianceStatus(b?.currentTemperature, b?.currentStage) !== 'violation')?.length,
    temperatureAlerts: violations?.length,
    completedToday: 38
  };

  const filteredBatches = activeFilter === 'all' 
    ? batches 
    : batches?.filter(batch => batch?.currentStage === activeFilter);

  const handleCompleteStage = (batchId) => {
    const batch = batches?.find(b => b?.batchId === batchId);
    if (!batch) return;

    const complianceStatus = getComplianceStatus(batch?.currentTemperature, batch?.currentStage);
    
    if (complianceStatus === 'violation') {
      alert('Cannot complete stage with temperature violation. Please record corrective action first.');
      return;
    }

    if (!batch?.currentTemperature) {
      alert('Please enter temperature reading before completing stage.');
      return;
    }

    const stageOrder = ['prep', 'cook', 'chill', 'pack'];
    const currentIndex = stageOrder?.indexOf(batch?.currentStage);
    
    if (currentIndex === stageOrder?.length - 1) {
      navigate('/quality-approval-interface');
    } else {
      const nextStage = stageOrder?.[currentIndex + 1];
      setBatches(batches?.map(b => 
        b?.batchId === batchId 
          ? { ...b, currentStage: nextStage, stageStartTime: new Date()?.toISOString(), currentTemperature: null }
          : b
      ));
    }
  };

  const handleRecordIssue = (batchId) => {
    setSelectedBatchForIssue(batchId);
    setIsIssueModalOpen(true);
  };

  const handleSubmitIssue = (batchId, issueData) => {
    console.log('Issue recorded for batch:', batchId, issueData);
  };

  const handleUpdateTemperature = (batchId, temperature) => {
    setBatches(batches?.map(b => 
      b?.batchId === batchId ? { ...b, currentTemperature: temperature } : b
    ));
  };

  const handleAssignStaff = (batchId, staff) => {
    setBatches(batches?.map(b => 
      b?.batchId === batchId ? { ...b, assignedStaff: staff } : b
    ));
  };

  return (
    <>
      <Helmet>
        <title>Production Stage Monitor - CentralKitchen</title>
        <meta name="description" content="Real-time monitoring of multi-stage food production workflows with temperature tracking and compliance alerts" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />

        <main className="px-4 md:px-6 lg:px-8 py-6 md:py-8 max-w-[1600px] mx-auto">
          <div className="mb-6 md:mb-8">
            <div className="flex items-center justify-between mb-4 md:mb-6 flex-wrap gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-heading font-bold text-foreground mb-2">
                  Production Stage Monitor
                </h1>
                <p className="text-sm md:text-base text-muted-foreground">
                  Real-time tracking of multi-stage production workflows with temperature compliance monitoring
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  iconName="RefreshCw"
                  iconPosition="left"
                  onClick={() => window.location?.reload()}
                >
                  Refresh
                </Button>
                <Button
                  variant="default"
                  iconName="Plus"
                  iconPosition="left"
                  onClick={() => navigate('/production-planning-dashboard')}
                >
                  New Batch
                </Button>
              </div>
            </div>

            <QuickStatsPanel stats={stats} />
          </div>

          {violations?.length > 0 && (
            <div className="mb-6">
              <ComplianceAlertBanner 
                violations={violations}
                onViewDetails={() => setActiveFilter('all')}
              />
            </div>
          )}

          <div className="mb-6">
            <StageFilterBar
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              stageCounts={stageCounts}
            />
          </div>

          {filteredBatches?.length === 0 ? (
            <div className="bg-card border border-border rounded-lg p-12 text-center">
              <Icon name="Layers" size={64} className="mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                No Batches in {activeFilter === 'all' ? 'Production' : activeFilter?.toUpperCase() + ' Stage'}
              </h3>
              <p className="text-muted-foreground mb-6">
                {activeFilter === 'all' ?'Start a new production batch to begin monitoring'
                  : `No batches currently in ${activeFilter} stage`
                }
              </p>
              <Button
                variant="default"
                iconName="Plus"
                iconPosition="left"
                onClick={() => navigate('/production-planning-dashboard')}
              >
                Create New Batch
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6">
              {filteredBatches?.map(batch => (
                <StageCard
                  key={batch?.batchId}
                  batch={batch}
                  onCompleteStage={handleCompleteStage}
                  onRecordIssue={handleRecordIssue}
                  onUpdateTemperature={handleUpdateTemperature}
                  onAssignStaff={handleAssignStaff}
                />
              ))}
            </div>
          )}
        </main>

        <IssueRecordModal
          isOpen={isIssueModalOpen}
          onClose={() => {
            setIsIssueModalOpen(false);
            setSelectedBatchForIssue(null);
          }}
          batchId={selectedBatchForIssue}
          onSubmit={handleSubmitIssue}
        />
      </div>
    </>
  );
};

export default ProductionStageMonitor;