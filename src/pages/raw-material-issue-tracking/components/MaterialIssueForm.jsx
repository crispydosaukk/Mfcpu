import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const MaterialIssueForm = ({ onIssue, batches, materials }) => {
  const [formData, setFormData] = useState({
    batchId: '',
    materialId: '',
    lotNumber: '',
    quantity: '',
    storageLocation: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [scanMode, setScanMode] = useState(false);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.batchId) newErrors.batchId = 'Batch selection is required';
    if (!formData?.materialId) newErrors.materialId = 'Material selection is required';
    if (!formData?.lotNumber) newErrors.lotNumber = 'Lot number is required for traceability';
    if (!formData?.quantity || parseFloat(formData?.quantity) <= 0) {
      newErrors.quantity = 'Valid quantity is required';
    }
    if (!formData?.storageLocation) newErrors.storageLocation = 'Storage location is required';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onIssue(formData);
      setFormData({
        batchId: '',
        materialId: '',
        lotNumber: '',
        quantity: '',
        storageLocation: '',
        notes: ''
      });
    }
  };

  const handleBarcodeScan = () => {
    setScanMode(!scanMode);
  };

  const storageLocations = [
    { value: 'cold-storage-1', label: 'Cold Storage Unit 1' },
    { value: 'cold-storage-2', label: 'Cold Storage Unit 2' },
    { value: 'dry-storage-a', label: 'Dry Storage Area A' },
    { value: 'dry-storage-b', label: 'Dry Storage Area B' },
    { value: 'freezer-1', label: 'Freezer Unit 1' },
    { value: 'freezer-2', label: 'Freezer Unit 2' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm">
      <div className="p-4 md:p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2">
            <Icon name="Package" size={24} />
            Issue Materials
          </h2>
          <Button
            variant={scanMode ? 'default' : 'outline'}
            size="sm"
            iconName="Scan"
            iconPosition="left"
            onClick={handleBarcodeScan}
          >
            {scanMode ? 'Manual Entry' : 'Scan Barcode'}
          </Button>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="p-4 md:p-6">
        {scanMode && (
          <div className="mb-6 p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <div className="flex items-center gap-3 mb-3">
              <Icon name="Camera" size={24} className="text-primary" />
              <p className="text-sm font-medium text-foreground">
                Barcode Scanner Active
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              Position barcode within the camera frame to scan automatically
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <Select
            label="Batch Number"
            description="Select production batch"
            placeholder="Choose batch"
            required
            options={batches}
            value={formData?.batchId}
            onChange={(value) => handleInputChange('batchId', value)}
            error={errors?.batchId}
          />

          <Select
            label="Material"
            description="Select ingredient"
            placeholder="Choose material"
            required
            searchable
            options={materials}
            value={formData?.materialId}
            onChange={(value) => handleInputChange('materialId', value)}
            error={errors?.materialId}
          />

          <Input
            label="Lot Number"
            type="text"
            placeholder="Enter lot number"
            description="Required for traceability"
            required
            value={formData?.lotNumber}
            onChange={(e) => handleInputChange('lotNumber', e?.target?.value)}
            error={errors?.lotNumber}
          />

          <Input
            label="Quantity (kg)"
            type="number"
            placeholder="0.00"
            description="Enter quantity to issue"
            required
            min="0.01"
            step="0.01"
            value={formData?.quantity}
            onChange={(e) => handleInputChange('quantity', e?.target?.value)}
            error={errors?.quantity}
          />

          <Select
            label="Storage Location"
            description="Select source location"
            placeholder="Choose location"
            required
            options={storageLocations}
            value={formData?.storageLocation}
            onChange={(value) => handleInputChange('storageLocation', value)}
            error={errors?.storageLocation}
          />

          <Input
            label="Notes (Optional)"
            type="text"
            placeholder="Additional remarks"
            description="Any special handling notes"
            value={formData?.notes}
            onChange={(e) => handleInputChange('notes', e?.target?.value)}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mt-6 pt-6 border-t border-border">
          <Button
            type="submit"
            variant="default"
            size="lg"
            iconName="CheckCircle"
            iconPosition="left"
            fullWidth
            className="sm:flex-1"
          >
            Issue Materials
          </Button>
          <Button
            type="button"
            variant="outline"
            size="lg"
            iconName="Printer"
            iconPosition="left"
            fullWidth
            className="sm:w-auto"
          >
            Print Receipt
          </Button>
        </div>
      </form>
    </div>
  );
};

export default MaterialIssueForm;