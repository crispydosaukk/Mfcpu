import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const AddStockModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    productName: '',
    category: '',
    quantity: '',
    unit: 'kg',
    lotNumber: '',
    storageLocation: '',
    expiryDate: '',
    supplierName: '',
    receivedDate: new Date()?.toISOString()?.split('T')?.[0]
  });

  const [errors, setErrors] = useState({});

  const categoryOptions = [
    { value: 'vegetables', label: 'Vegetables' },
    { value: 'proteins', label: 'Proteins' },
    { value: 'dairy', label: 'Dairy Products' },
    { value: 'grains', label: 'Grains & Rice' },
    { value: 'spices', label: 'Spices & Condiments' },
    { value: 'oils', label: 'Oils & Fats' },
    { value: 'frozen', label: 'Frozen Items' }
  ];

  const locationOptions = [
    { value: 'cold-storage-1', label: 'Cold Storage Unit 1' },
    { value: 'cold-storage-2', label: 'Cold Storage Unit 2' },
    { value: 'cold-storage-3', label: 'Cold Storage Unit 3' },
    { value: 'dry-storage-1', label: 'Dry Storage Area 1' },
    { value: 'dry-storage-2', label: 'Dry Storage Area 2' },
    { value: 'freezer-1', label: 'Freezer Unit 1' },
    { value: 'freezer-2', label: 'Freezer Unit 2' }
  ];

  const unitOptions = [
    { value: 'kg', label: 'Kilograms (kg)' },
    { value: 'ltr', label: 'Liters (ltr)' },
    { value: 'pcs', label: 'Pieces (pcs)' },
    { value: 'box', label: 'Boxes' }
  ];

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.productName?.trim()) newErrors.productName = 'Product name is required';
    if (!formData?.category) newErrors.category = 'Category is required';
    if (!formData?.quantity || parseFloat(formData?.quantity) <= 0) newErrors.quantity = 'Valid quantity is required';
    if (!formData?.lotNumber?.trim()) newErrors.lotNumber = 'Lot number is required';
    if (!formData?.storageLocation) newErrors.storageLocation = 'Storage location is required';
    if (!formData?.expiryDate) newErrors.expiryDate = 'Expiry date is required';
    if (!formData?.supplierName?.trim()) newErrors.supplierName = 'Supplier name is required';

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
      setFormData({
        productName: '',
        category: '',
        quantity: '',
        unit: 'kg',
        lotNumber: '',
        storageLocation: '',
        expiryDate: '',
        supplierName: '',
        receivedDate: new Date()?.toISOString()?.split('T')?.[0]
      });
      setErrors({});
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-200" onClick={onClose} />
      <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
            <h2 className="text-xl font-heading font-semibold text-foreground flex items-center gap-2">
              <Icon name="Plus" size={24} />
              Add New Stock
            </h2>
            <button
              onClick={onClose}
              className="touch-target flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted transition-smooth"
              aria-label="Close modal"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Product Name"
                type="text"
                placeholder="Enter product name"
                value={formData?.productName}
                onChange={(e) => handleChange('productName', e?.target?.value)}
                error={errors?.productName}
                required
              />

              <Select
                label="Category"
                options={categoryOptions}
                value={formData?.category}
                onChange={(value) => handleChange('category', value)}
                placeholder="Select category"
                error={errors?.category}
                required
              />

              <Input
                label="Quantity"
                type="number"
                placeholder="Enter quantity"
                value={formData?.quantity}
                onChange={(e) => handleChange('quantity', e?.target?.value)}
                error={errors?.quantity}
                required
              />

              <Select
                label="Unit"
                options={unitOptions}
                value={formData?.unit}
                onChange={(value) => handleChange('unit', value)}
                required
              />

              <Input
                label="Lot Number"
                type="text"
                placeholder="Enter lot number"
                value={formData?.lotNumber}
                onChange={(e) => handleChange('lotNumber', e?.target?.value)}
                error={errors?.lotNumber}
                required
              />

              <Select
                label="Storage Location"
                options={locationOptions}
                value={formData?.storageLocation}
                onChange={(value) => handleChange('storageLocation', value)}
                placeholder="Select location"
                error={errors?.storageLocation}
                required
              />

              <Input
                label="Expiry Date"
                type="date"
                value={formData?.expiryDate}
                onChange={(e) => handleChange('expiryDate', e?.target?.value)}
                error={errors?.expiryDate}
                required
              />

              <Input
                label="Received Date"
                type="date"
                value={formData?.receivedDate}
                onChange={(e) => handleChange('receivedDate', e?.target?.value)}
                required
              />

              <div className="md:col-span-2">
                <Input
                  label="Supplier Name"
                  type="text"
                  placeholder="Enter supplier name"
                  value={formData?.supplierName}
                  onChange={(e) => handleChange('supplierName', e?.target?.value)}
                  error={errors?.supplierName}
                  required
                />
              </div>
            </div>
          </form>

          <div className="flex items-center justify-end gap-3 p-4 md:p-6 border-t border-border bg-muted/30">
            <Button
              variant="outline"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              variant="default"
              iconName="Check"
              onClick={handleSubmit}
            >
              Add Stock
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AddStockModal;