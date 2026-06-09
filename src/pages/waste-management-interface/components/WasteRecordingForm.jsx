import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const WasteRecordingForm = ({ onWasteRecord, batches }) => {
  const [formData, setFormData] = useState({
    wasteType: '',
    batchNumber: '',
    quantity: '',
    staffId: '',
    reasonCode: '',
    description: '',
    photoEvidence: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedBatchDetails, setSelectedBatchDetails] = useState(null);

  const wasteTypeOptions = [
    { value: 'spoilage', label: 'Spoilage', description: 'Product deterioration or contamination' },
    { value: 'spillage', label: 'Spillage', description: 'Accidental spills or drops' },
    { value: 'leftovers', label: 'Leftovers', description: 'Excess production or unused portions' }
  ];

  const staffOptions = [
    { value: 'sarah-martinez', label: 'Sarah Martinez - Head Chef' },
    { value: 'james-chen', label: 'James Chen - Sous Chef' },
    { value: 'maria-garcia', label: 'Maria Garcia - Line Cook' },
    { value: 'david-kumar', label: 'David Kumar - Prep Chef' },
    { value: 'john-chen', label: 'John Chen - Kitchen Manager' },
    { value: 'ahmed-hassan', label: 'Ahmed Hassan - Quality Control' }
  ];

  const reasonCodeOptions = [
    { value: 'temperature-abuse', label: 'Temperature Abuse', description: 'Improper temperature control' },
    { value: 'expired', label: 'Expired Product', description: 'Past expiration date' },
    { value: 'contamination', label: 'Contamination', description: 'Cross-contamination or foreign object' },
    { value: 'handling-error', label: 'Handling Error', description: 'Dropped or mishandled' },
    { value: 'overproduction', label: 'Overproduction', description: 'Excess quantity produced' },
    { value: 'quality-defect', label: 'Quality Defect', description: 'Failed quality inspection' },
    { value: 'packaging-damage', label: 'Packaging Damage', description: 'Damaged packaging or container' },
    { value: 'other', label: 'Other', description: 'Other reason (specify in description)' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }

    // Auto-populate batch details when batch is selected
    if (field === 'batchNumber') {
      const selectedBatch = batches?.find(b => b?.value === value);
      setSelectedBatchDetails(selectedBatch);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.wasteType) newErrors.wasteType = 'Waste type is required';
    if (!formData?.batchNumber) newErrors.batchNumber = 'Batch selection is required for traceability';
    if (!formData?.quantity || parseFloat(formData?.quantity) <= 0) {
      newErrors.quantity = 'Valid quantity is required';
    }
    if (!formData?.staffId) newErrors.staffId = 'Staff assignment is required for accountability';
    if (!formData?.reasonCode) newErrors.reasonCode = 'Reason code is required';
    if (!formData?.description?.trim()) newErrors.description = 'Description is required for audit trail';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      
      const selectedStaff = staffOptions?.find(s => s?.value === formData?.staffId);
      const selectedWasteType = wasteTypeOptions?.find(w => w?.value === formData?.wasteType);
      const selectedReason = reasonCodeOptions?.find(r => r?.value === formData?.reasonCode);
      const selectedBatch = batches?.find(b => b?.value === formData?.batchNumber);

      const wasteData = {
        ...formData,
        staffMember: selectedStaff?.label?.split(' - ')?.[0] || '',
        wasteTypeLabel: selectedWasteType?.label || '',
        reasonLabel: selectedReason?.label || '',
        productName: selectedBatch?.label?.split(' - ')?.[1] || ''
      };

      setTimeout(() => {
        onWasteRecord(wasteData);
        setFormData({
          wasteType: '',
          batchNumber: '',
          quantity: '',
          staffId: '',
          reasonCode: '',
          description: '',
          photoEvidence: false
        });
        setSelectedBatchDetails(null);
        setIsSubmitting(false);
      }, 800);
    }
  };

  const handlePhotoCapture = () => {
    setFormData(prev => ({ ...prev, photoEvidence: !prev?.photoEvidence }));
  };

  const estimatedCost = selectedBatchDetails && formData?.quantity 
    ? (parseFloat(formData?.quantity) * selectedBatchDetails?.unitCost)?.toFixed(2)
    : '0.00';

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="p-4 md:p-6 border-b border-border">
        <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2">
          <Icon name="ClipboardList" size={24} />
          Record Waste Incident
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Complete all fields for HACCP compliance and audit trail
        </p>
      </div>

      <form onSubmit={handleSubmit} className="p-4 md:p-6">
        <div className="space-y-4">
          {/* Waste Type Selection */}
          <Select
            label="Waste Type"
            placeholder="Select waste type"
            options={wasteTypeOptions}
            value={formData?.wasteType}
            onChange={(value) => handleInputChange('wasteType', value)}
            error={errors?.wasteType}
            required
          />

          {/* Batch Number Selection */}
          <Select
            label="Batch Number"
            placeholder="Select batch for linkage"
            options={batches}
            value={formData?.batchNumber}
            onChange={(value) => handleInputChange('batchNumber', value)}
            error={errors?.batchNumber}
            searchable
            required
            description="Mandatory for complete traceability"
          />

          {/* Batch Details Display */}
          {selectedBatchDetails && (
            <div className="p-3 bg-primary/5 border border-primary/20 rounded-md">
              <div className="flex items-center gap-2 mb-2">
                <Icon name="Package" size={16} className="text-primary" />
                <span className="text-sm font-medium text-foreground">
                  Batch Details
                </span>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p><strong>Product:</strong> {selectedBatchDetails?.label?.split(' - ')?.[1]}</p>
                <p><strong>Unit Cost:</strong> ${selectedBatchDetails?.unitCost?.toFixed(2)} per {selectedBatchDetails?.unit}</p>
              </div>
            </div>
          )}

          {/* Quantity Input */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="number"
              label="Quantity"
              placeholder="Enter quantity"
              value={formData?.quantity}
              onChange={(e) => handleInputChange('quantity', e?.target?.value)}
              error={errors?.quantity}
              required
              step="0.1"
              min="0"
            />
            {selectedBatchDetails && formData?.quantity && (
              <div className="flex flex-col justify-end">
                <div className="p-3 bg-warning/10 border border-warning/20 rounded-md">
                  <p className="text-xs text-muted-foreground mb-1">Estimated Cost Impact</p>
                  <p className="text-lg font-semibold text-warning">
                    ${estimatedCost}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Staff Assignment */}
          <Select
            label="Staff Member"
            placeholder="Assign responsible staff"
            options={staffOptions}
            value={formData?.staffId}
            onChange={(value) => handleInputChange('staffId', value)}
            error={errors?.staffId}
            searchable
            required
            description="For accountability tracking"
          />

          {/* Reason Code */}
          <Select
            label="Reason Code"
            placeholder="Select reason for waste"
            options={reasonCodeOptions}
            value={formData?.reasonCode}
            onChange={(value) => handleInputChange('reasonCode', value)}
            error={errors?.reasonCode}
            required
          />

          {/* Description */}
          <div>
            <label className="text-sm font-medium text-foreground mb-2 block">
              Description <span className="text-destructive">*</span>
            </label>
            <textarea
              className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              placeholder="Provide detailed description for audit trail..."
              value={formData?.description}
              onChange={(e) => handleInputChange('description', e?.target?.value)}
              rows={3}
            />
            {errors?.description && (
              <p className="text-sm text-destructive mt-1">{errors?.description}</p>
            )}
          </div>

          {/* Photo Evidence */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-md border border-border">
            <div className="flex items-center gap-3">
              <Icon name="Camera" size={20} className="text-muted-foreground" />
              <div>
                <p className="text-sm font-medium text-foreground">Photo Evidence</p>
                <p className="text-xs text-muted-foreground">Capture photo for quality control documentation</p>
              </div>
            </div>
            <Button
              type="button"
              variant={formData?.photoEvidence ? 'success' : 'outline'}
              size="sm"
              iconName={formData?.photoEvidence ? 'Check' : 'Camera'}
              onClick={handlePhotoCapture}
            >
              {formData?.photoEvidence ? 'Captured' : 'Capture'}
            </Button>
          </div>
        </div>

        {/* Submit Button */}
        <div className="mt-6 flex gap-3">
          <Button
            type="submit"
            variant="default"
            iconName="Save"
            iconPosition="left"
            loading={isSubmitting}
            fullWidth
          >
            {isSubmitting ? 'Recording Waste...' : 'Record Waste'}
          </Button>
        </div>
      </form>
    </div>
  );
};

export default WasteRecordingForm;