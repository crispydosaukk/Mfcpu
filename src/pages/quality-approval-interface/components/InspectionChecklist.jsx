import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import { Checkbox } from '../../../components/ui/Checkbox';

const InspectionChecklist = ({ onChecklistComplete }) => {
  const [checklistItems, setChecklistItems] = useState([
    { id: 1, category: 'Visual Quality', item: 'Product appearance meets standards', checked: false, required: true },
    { id: 2, category: 'Visual Quality', item: 'Color consistency verified', checked: false, required: true },
    { id: 3, category: 'Visual Quality', item: 'No visible contamination', checked: false, required: true },
    { id: 4, category: 'Temperature', item: 'Final temperature within range', checked: false, required: true },
    { id: 5, category: 'Temperature', item: 'Cooling rate documented', checked: false, required: true },
    { id: 6, category: 'Packaging', item: 'Packaging integrity verified', checked: false, required: true },
    { id: 7, category: 'Packaging', item: 'Seal quality acceptable', checked: false, required: true },
    { id: 8, category: 'Packaging', item: 'No damage or defects', checked: false, required: true },
    { id: 9, category: 'Labeling', item: 'Batch number correct', checked: false, required: true },
    { id: 10, category: 'Labeling', item: 'Expiry date accurate', checked: false, required: true },
    { id: 11, category: 'Labeling', item: 'QR code scannable', checked: false, required: true },
    { id: 12, category: 'Labeling', item: 'Allergen information present', checked: false, required: true },
    { id: 13, category: 'Weight/Quantity', item: 'Weight within tolerance', checked: false, required: true },
    { id: 14, category: 'Weight/Quantity', item: 'Portion size consistent', checked: false, required: true },
    { id: 15, category: 'Documentation', item: 'Production records complete', checked: false, required: true },
    { id: 16, category: 'Documentation', item: 'Traceability verified', checked: false, required: true }
  ]);

  const handleCheckboxChange = (id) => {
    const updatedItems = checklistItems?.map(item =>
      item?.id === id ? { ...item, checked: !item?.checked } : item
    );
    setChecklistItems(updatedItems);
    
    const allChecked = updatedItems?.every(item => item?.checked);
    onChecklistComplete(allChecked);
  };

  const categories = [...new Set(checklistItems.map(item => item.category))];
  const completionPercentage = Math.round((checklistItems?.filter(item => item?.checked)?.length / checklistItems?.length) * 100);

  return (
    <div className="bg-card border border-border rounded-lg p-4 md:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 md:mb-6">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground flex items-center gap-2">
          <Icon name="ClipboardCheck" size={24} />
          Quality Inspection Checklist
        </h3>
        <div className="flex items-center gap-3">
          <div className="flex-1 sm:w-32 h-2 bg-muted rounded-full overflow-hidden">
            <div 
              className="h-full bg-success transition-smooth"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
          <span className="text-sm md:text-base font-semibold text-foreground whitespace-nowrap">
            {completionPercentage}%
          </span>
        </div>
      </div>
      <div className="space-y-4 md:space-y-6">
        {categories?.map((category) => (
          <div key={category} className="bg-background border border-border rounded-lg p-3 md:p-4">
            <h4 className="text-base md:text-lg font-semibold text-foreground mb-3 md:mb-4 flex items-center gap-2">
              <Icon name="FolderOpen" size={18} />
              {category}
            </h4>
            <div className="space-y-3">
              {checklistItems?.filter(item => item?.category === category)?.map((item) => (
                  <div key={item?.id} className="flex items-start gap-3 p-2 hover:bg-muted/30 rounded-md transition-smooth">
                    <Checkbox
                      checked={item?.checked}
                      onChange={() => handleCheckboxChange(item?.id)}
                      className="mt-0.5"
                    />
                    <div className="flex-1">
                      <label className="text-sm md:text-base text-foreground cursor-pointer">
                        {item?.item}
                        {item?.required && (
                          <span className="text-error ml-1">*</span>
                        )}
                      </label>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
      {completionPercentage < 100 && (
        <div className="mt-4 p-3 md:p-4 bg-warning/10 border border-warning/20 rounded-md">
          <p className="text-sm md:text-base text-warning flex items-center gap-2">
            <Icon name="AlertCircle" size={20} />
            Complete all checklist items before approval
          </p>
        </div>
      )}
    </div>
  );
};

export default InspectionChecklist;