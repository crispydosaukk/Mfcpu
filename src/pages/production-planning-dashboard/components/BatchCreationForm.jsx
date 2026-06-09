import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const BatchCreationForm = ({ onBatchCreate, existingStock }) => {
  const [formData, setFormData] = useState({
    product: '',
    quantity: '',
    unit: 'kg',
    productionDate: new Date()?.toISOString()?.split('T')?.[0],
    shelfLife: '',
    assignedChef: '',
    assignedStation: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});
  const [isCalculating, setIsCalculating] = useState(false);

  const productOptions = [
    { 
      value: 'chicken-tikka-masala', 
      label: 'Chicken Tikka Masala',
      description: 'Shelf life: 3 days',
      shelfLife: 3
    },
    { 
      value: 'vegetable-biryani', 
      label: 'Vegetable Biryani',
      description: 'Shelf life: 2 days',
      shelfLife: 2
    },
    { 
      value: 'butter-chicken', 
      label: 'Butter Chicken',
      description: 'Shelf life: 3 days',
      shelfLife: 3
    },
    { 
      value: 'paneer-tikka', 
      label: 'Paneer Tikka',
      description: 'Shelf life: 2 days',
      shelfLife: 2
    },
    { 
      value: 'dal-makhani', 
      label: 'Dal Makhani',
      description: 'Shelf life: 4 days',
      shelfLife: 4
    },
    { 
      value: 'lamb-rogan-josh', 
      label: 'Lamb Rogan Josh',
      description: 'Shelf life: 3 days',
      shelfLife: 3
    }
  ];

  const unitOptions = [
    { value: 'kg', label: 'Kilograms (kg)' },
    { value: 'lbs', label: 'Pounds (lbs)' },
    { value: 'portions', label: 'Portions' }
  ];

  const chefOptions = [
    { value: 'sarah-martinez', label: 'Sarah Martinez - Head Chef' },
    { value: 'james-chen', label: 'James Chen - Sous Chef' },
    { value: 'maria-garcia', label: 'Maria Garcia - Line Cook' },
    { value: 'david-kumar', label: 'David Kumar - Prep Chef' }
  ];

  const stationOptions = [
    { value: 'station-1', label: 'Station 1 - Prep Area' },
    { value: 'station-2', label: 'Station 2 - Main Kitchen' },
    { value: 'station-3', label: 'Station 3 - Grill Section' },
    { value: 'station-4', label: 'Station 4 - Packing Area' }
  ];

  const handleProductChange = (value) => {
    const selectedProduct = productOptions?.find(p => p?.value === value);
    if (selectedProduct) {
      setFormData(prev => ({
        ...prev,
        product: value,
        shelfLife: selectedProduct?.shelfLife?.toString()
      }));
      calculateExpiryDate(selectedProduct?.shelfLife);
    }
  };

  const calculateExpiryDate = (shelfLifeDays) => {
    setIsCalculating(true);
    setTimeout(() => {
      const productionDate = new Date(formData.productionDate);
      const expiryDate = new Date(productionDate);
      expiryDate?.setDate(expiryDate?.getDate() + shelfLifeDays);
      setFormData(prev => ({
        ...prev,
        expiryDate: expiryDate?.toISOString()?.split('T')?.[0]
      }));
      setIsCalculating(false);
    }, 500);
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors?.[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.product) newErrors.product = 'Product selection is required';
    if (!formData?.quantity || parseFloat(formData?.quantity) <= 0) {
      newErrors.quantity = 'Valid quantity is required';
    }
    if (!formData?.assignedChef) newErrors.assignedChef = 'Chef assignment is required';
    if (!formData?.assignedStation) newErrors.assignedStation = 'Station assignment is required';

    const existingStockItem = existingStock?.find(
      item => item?.product?.toLowerCase()?.includes(formData?.product?.split('-')?.join(' '))
    );
    
    if (existingStockItem && parseFloat(existingStockItem?.quantity) > 10) {
      newErrors.quantity = `Warning: ${existingStockItem?.quantity} ${existingStockItem?.unit} already in stock`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      const batchNumber = `CK-${new Date()?.getFullYear()}${(new Date()?.getMonth() + 1)?.toString()?.padStart(2, '0')}-${Math.floor(Math.random() * 900 + 100)}`;
      onBatchCreate({
        ...formData,
        batchNumber,
        status: 'planned',
        createdAt: new Date()?.toISOString()
      });
      
      setFormData({
        product: '',
        quantity: '',
        unit: 'kg',
        productionDate: new Date()?.toISOString()?.split('T')?.[0],
        shelfLife: '',
        assignedChef: '',
        assignedStation: '',
        notes: ''
      });
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-md flex items-center justify-center">
          <Icon name="Plus" size={20} color="var(--color-primary)" />
        </div>
        <div>
          <h2 className="text-lg md:text-xl font-heading font-semibold text-foreground">
            Create Production Batch
          </h2>
          <p className="text-sm text-muted-foreground">
            Plan new batch with automated calculations
          </p>
        </div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Select
            label="Product"
            placeholder="Select product to produce"
            description="Choose from available recipes"
            required
            searchable
            options={productOptions}
            value={formData?.product}
            onChange={handleProductChange}
            error={errors?.product}
          />

          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Quantity"
              type="number"
              placeholder="0.00"
              required
              min="0.01"
              step="0.01"
              value={formData?.quantity}
              onChange={(e) => handleInputChange('quantity', e?.target?.value)}
              error={errors?.quantity}
            />
            <Select
              label="Unit"
              options={unitOptions}
              value={formData?.unit}
              onChange={(value) => handleInputChange('unit', value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <Input
            label="Production Date"
            type="date"
            required
            value={formData?.productionDate}
            onChange={(e) => handleInputChange('productionDate', e?.target?.value)}
          />

          <Input
            label="Shelf Life (Days)"
            type="number"
            placeholder="Auto-calculated"
            disabled
            value={formData?.shelfLife}
            description="Based on product type"
          />

          <div className="relative">
            <Input
              label="Expiry Date"
              type="date"
              disabled
              value={formData?.expiryDate || ''}
              description="Auto-calculated"
            />
            {isCalculating && (
              <div className="absolute right-3 top-9">
                <Icon name="Loader" size={16} className="animate-spin text-primary" />
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Select
            label="Assigned Chef"
            placeholder="Select chef"
            description="Responsible for production"
            required
            searchable
            options={chefOptions}
            value={formData?.assignedChef}
            onChange={(value) => handleInputChange('assignedChef', value)}
            error={errors?.assignedChef}
          />

          <Select
            label="Production Station"
            placeholder="Select station"
            description="Kitchen work area"
            required
            options={stationOptions}
            value={formData?.assignedStation}
            onChange={(value) => handleInputChange('assignedStation', value)}
            error={errors?.assignedStation}
          />
        </div>

        <Input
          label="Production Notes"
          type="text"
          placeholder="Special instructions or considerations"
          value={formData?.notes}
          onChange={(e) => handleInputChange('notes', e?.target?.value)}
          description="Optional additional information"
        />

        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
          <Button
            type="submit"
            variant="default"
            iconName="CheckCircle"
            iconPosition="left"
            className="flex-1"
          >
            Create Batch
          </Button>
          <Button
            type="button"
            variant="outline"
            iconName="Calendar"
            iconPosition="left"
            className="flex-1"
          >
            Schedule for Later
          </Button>
        </div>
      </form>
    </div>
  );
};

export default BatchCreationForm;