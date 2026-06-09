import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ApprovalActionsPanel = ({ 
  isChecklistComplete, 
  onApprove, 
  onReject,
  batchId 
}) => {
  const [showSignature, setShowSignature] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signature, setSignature] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const canvasRef = useRef(null);

  const startDrawing = (e) => {
    const canvas = canvasRef?.current;
    const rect = canvas?.getBoundingClientRect();
    const x = (e?.clientX || e?.touches?.[0]?.clientX) - rect?.left;
    const y = (e?.clientY || e?.touches?.[0]?.clientY) - rect?.top;
    
    const ctx = canvas?.getContext('2d');
    ctx?.beginPath();
    ctx?.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    
    const canvas = canvasRef?.current;
    const rect = canvas?.getBoundingClientRect();
    const x = (e?.clientX || e?.touches?.[0]?.clientX) - rect?.left;
    const y = (e?.clientY || e?.touches?.[0]?.clientY) - rect?.top;
    
    const ctx = canvas?.getContext('2d');
    ctx?.lineTo(x, y);
    ctx.strokeStyle = '#1E3A8A';
    ctx.lineWidth = 2;
    ctx?.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
    const canvas = canvasRef?.current;
    setSignature(canvas?.toDataURL());
  };

  const clearSignature = () => {
    const canvas = canvasRef?.current;
    const ctx = canvas?.getContext('2d');
    ctx?.clearRect(0, 0, canvas?.width, canvas?.height);
    setSignature(null);
  };

  const handleApprove = () => {
    if (!isChecklistComplete) {
      alert('Please complete all checklist items before approval');
      return;
    }
    if (!signature) {
      alert('Digital signature is required for approval');
      return;
    }
    onApprove({ signature, timestamp: new Date()?.toISOString() });
  };

  const handleReject = () => {
    if (!rejectionReason?.trim()) {
      alert('Please provide a reason for rejection');
      return;
    }
    onReject({ reason: rejectionReason, timestamp: new Date()?.toISOString() });
    setShowRejectionModal(false);
    setRejectionReason('');
  };

  return (
    <>
      <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground mb-4 md:mb-6 flex items-center gap-2">
          <Icon name="CheckSquare" size={24} />
          Approval Actions
        </h3>

        <div className="space-y-4 md:space-y-6">
          <div className="bg-background border border-border rounded-lg p-3 md:p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-base md:text-lg font-semibold text-foreground flex items-center gap-2">
                <Icon name="PenTool" size={18} />
                Digital Signature
              </h4>
              {!showSignature && (
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Edit"
                  onClick={() => setShowSignature(true)}
                >
                  Add Signature
                </Button>
              )}
            </div>

            {showSignature && (
              <div className="space-y-3">
                <div className="border-2 border-dashed border-border rounded-lg overflow-hidden bg-white">
                  <canvas
                    ref={canvasRef}
                    width={600}
                    height={200}
                    className="w-full touch-none"
                    onMouseDown={startDrawing}
                    onMouseMove={draw}
                    onMouseUp={stopDrawing}
                    onMouseLeave={stopDrawing}
                    onTouchStart={startDrawing}
                    onTouchMove={draw}
                    onTouchEnd={stopDrawing}
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="RotateCcw"
                    onClick={clearSignature}
                  >
                    Clear
                  </Button>
                  <Button
                    variant="secondary"
                    size="sm"
                    iconName="Check"
                    onClick={() => setShowSignature(false)}
                    disabled={!signature}
                  >
                    Confirm
                  </Button>
                </div>
              </div>
            )}

            {signature && !showSignature && (
              <div className="border border-border rounded-lg p-3 bg-success/5">
                <p className="text-sm text-success flex items-center gap-2">
                  <Icon name="CheckCircle" size={16} />
                  Signature captured successfully
                </p>
              </div>
            )}
          </div>

          <div className="bg-background border border-border rounded-lg p-3 md:p-4">
            <h4 className="text-base md:text-lg font-semibold text-foreground mb-3 flex items-center gap-2">
              <Icon name="Info" size={18} />
              Approval Information
            </h4>
            <div className="space-y-2 text-sm md:text-base">
              <div className="flex items-center justify-between p-2 hover:bg-muted/30 rounded-md transition-smooth">
                <span className="text-muted-foreground">Batch ID:</span>
                <span className="font-mono font-semibold text-foreground">{batchId}</span>
              </div>
              <div className="flex items-center justify-between p-2 hover:bg-muted/30 rounded-md transition-smooth">
                <span className="text-muted-foreground">Approver:</span>
                <span className="text-foreground">Sarah Martinez (Head Chef)</span>
              </div>
              <div className="flex items-center justify-between p-2 hover:bg-muted/30 rounded-md transition-smooth">
                <span className="text-muted-foreground">Date & Time:</span>
                <span className="font-mono text-foreground">
                  {new Date()?.toLocaleString('en-US', { 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric',
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="success"
              size="lg"
              iconName="CheckCircle"
              onClick={handleApprove}
              disabled={!isChecklistComplete || !signature}
              fullWidth
              className="sm:flex-1"
            >
              Approve Batch
            </Button>
            <Button
              variant="destructive"
              size="lg"
              iconName="XCircle"
              onClick={() => setShowRejectionModal(true)}
              fullWidth
              className="sm:flex-1"
            >
              Reject Batch
            </Button>
          </div>

          {!isChecklistComplete && (
            <div className="p-3 md:p-4 bg-warning/10 border border-warning/20 rounded-md">
              <p className="text-sm md:text-base text-warning flex items-center gap-2">
                <Icon name="AlertCircle" size={20} />
                Complete all checklist items to enable approval
              </p>
            </div>
          )}
        </div>
      </div>
      {showRejectionModal && (
        <>
          <div 
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-200"
            onClick={() => setShowRejectionModal(false)}
          />
          <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-lg shadow-2xl w-full max-w-md">
              <div className="p-4 md:p-6 border-b border-border">
                <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2">
                  <Icon name="XCircle" size={24} className="text-error" />
                  Reject Batch
                </h3>
              </div>
              
              <div className="p-4 md:p-6 space-y-4">
                <p className="text-sm md:text-base text-muted-foreground">
                  Please provide a detailed reason for rejecting this batch. This information will be recorded in the audit trail.
                </p>
                
                <Input
                  label="Rejection Reason"
                  type="text"
                  placeholder="Enter reason for rejection"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e?.target?.value)}
                  required
                  description="Minimum 10 characters required"
                />
              </div>

              <div className="p-4 md:p-6 border-t border-border flex gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowRejectionModal(false);
                    setRejectionReason('');
                  }}
                  fullWidth
                >
                  Cancel
                </Button>
                <Button
                  variant="destructive"
                  onClick={handleReject}
                  disabled={rejectionReason?.trim()?.length < 10}
                  fullWidth
                >
                  Confirm Rejection
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default ApprovalActionsPanel;