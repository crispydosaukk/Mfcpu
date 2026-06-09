import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const IssueRecordModal = ({ isOpen, onClose, batchId, onSubmit }) => {
  const [issueData, setIssueData] = useState({
    issueType: '',
    description: '',
    correctiveAction: '',
    reportedBy: 'Sarah Martinez'
  });

  const issueTypes = [
    { value: 'temperature', label: 'Temperature Non-Compliance' },
    { value: 'equipment', label: 'Equipment Malfunction' },
    { value: 'quality', label: 'Quality Concern' },
    { value: 'timing', label: 'Timing Delay' },
    { value: 'contamination', label: 'Contamination Risk' },
    { value: 'other', label: 'Other Issue' }
  ];

  const handleSubmit = (e) => {
    e?.preventDefault();
    onSubmit(batchId, issueData);
    setIssueData({
      issueType: '',
      description: '',
      correctiveAction: '',
      reportedBy: 'Sarah Martinez'
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      <div 
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-300"
        onClick={onClose}
      />
      <div className="fixed inset-0 z-300 flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <div className="sticky top-0 bg-card border-b border-border p-4 md:p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
                <Icon name="AlertCircle" size={20} className="text-error" />
              </div>
              <div>
                <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
                  Record Production Issue
                </h2>
                <p className="text-sm text-muted-foreground">
                  Batch: {batchId}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="touch-target w-10 h-10 flex items-center justify-center rounded-lg hover:bg-muted transition-smooth"
              aria-label="Close modal"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-4 md:p-6 space-y-4 md:space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Issue Type *
              </label>
              <select
                value={issueData?.issueType}
                onChange={(e) => setIssueData({ ...issueData, issueType: e?.target?.value })}
                required
                className="w-full px-4 h-12 rounded-lg border-2 border-border bg-background text-foreground focus:border-primary focus:ring-3 focus:ring-ring outline-none transition-smooth"
              >
                <option value="">Select issue type</option>
                {issueTypes?.map(type => (
                  <option key={type?.value} value={type?.value}>
                    {type?.label}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label="Issue Description"
              type="text"
              placeholder="Describe the issue in detail"
              value={issueData?.description}
              onChange={(e) => setIssueData({ ...issueData, description: e?.target?.value })}
              required
              description="Provide specific details about what went wrong"
            />

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Corrective Action Taken *
              </label>
              <textarea
                value={issueData?.correctiveAction}
                onChange={(e) => setIssueData({ ...issueData, correctiveAction: e?.target?.value })}
                required
                rows={4}
                placeholder="Describe the corrective action taken to resolve the issue"
                className="w-full px-4 py-3 rounded-lg border-2 border-border bg-background text-foreground focus:border-primary focus:ring-3 focus:ring-ring outline-none transition-smooth resize-none"
              />
            </div>

            <Input
              label="Reported By"
              type="text"
              value={issueData?.reportedBy}
              disabled
              description="Current logged-in user"
            />

            <div className="bg-warning/10 border-2 border-warning rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Icon name="Info" size={20} className="text-warning flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-semibold text-warning mb-1">Important Notice</h4>
                  <p className="text-sm text-warning/80">
                    This issue will be logged in the audit trail and may require management review. Ensure all information is accurate and complete.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                fullWidth
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                variant="default"
                fullWidth
                iconName="Save"
                iconPosition="left"
              >
                Submit Issue Report
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default IssueRecordModal;