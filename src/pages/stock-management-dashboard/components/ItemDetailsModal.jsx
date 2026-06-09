import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ItemDetailsModal = ({ isOpen, onClose, item }) => {
  if (!isOpen || !item) return null;

  const getExpiryStatus = (expiryDate) => {
    const today = new Date('2026-01-18');
    const expiry = new Date(expiryDate);
    const daysUntilExpiry = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

    if (daysUntilExpiry < 0) return { status: 'Expired', color: 'bg-error text-error-foreground' };
    if (daysUntilExpiry <= 2) return { status: `Expires in ${daysUntilExpiry} days`, color: 'bg-error text-error-foreground' };
    if (daysUntilExpiry <= 7) return { status: `Expires in ${daysUntilExpiry} days`, color: 'bg-warning text-warning-foreground' };
    return { status: `Expires in ${daysUntilExpiry} days`, color: 'bg-success text-success-foreground' };
  };

  const expiryStatus = getExpiryStatus(item?.expiryDate);

  const detailSections = [
    {
      title: 'Product Information',
      items: [
        { label: 'Product Name', value: item?.productName, icon: 'Package' },
        { label: 'Category', value: item?.category, icon: 'Tag' },
        { label: 'Lot Number', value: item?.lotNumber, icon: 'Hash' },
        { label: 'Unit', value: item?.unit, icon: 'Scale' }
      ]
    },
    {
      title: 'Stock Details',
      items: [
        { label: 'Current Stock', value: `${item?.currentStock} ${item?.unit}`, icon: 'Database' },
        { label: 'Minimum Stock', value: `${item?.minimumStock} ${item?.unit}`, icon: 'AlertTriangle' },
        { label: 'Storage Location', value: item?.storageLocation, icon: 'MapPin' },
        { label: 'Storage Temperature', value: item?.storageTemp, icon: 'Thermometer' }
      ]
    },
    {
      title: 'Date Information',
      items: [
        { label: 'Received Date', value: new Date(item.receivedDate)?.toLocaleDateString('en-US'), icon: 'Calendar' },
        { label: 'Expiry Date', value: new Date(item.expiryDate)?.toLocaleDateString('en-US'), icon: 'Clock' },
        { label: 'Days Until Expiry', value: expiryStatus?.status, icon: 'AlertCircle' }
      ]
    },
    {
      title: 'Supplier Information',
      items: [
        { label: 'Supplier Name', value: item?.supplierName, icon: 'Truck' },
        { label: 'Supplier Contact', value: item?.supplierContact, icon: 'Phone' }
      ]
    }
  ];

  return (
    <>
      <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-200" onClick={onClose} />
      <div className="fixed inset-0 z-200 flex items-center justify-center p-4">
        <div className="bg-card border border-border rounded-lg shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-4 md:p-6 border-b border-border">
            <h2 className="text-xl font-heading font-semibold text-foreground flex items-center gap-2">
              <Icon name="Eye" size={24} />
              Stock Details
            </h2>
            <button
              onClick={onClose}
              className="touch-target flex items-center justify-center w-8 h-8 rounded-md hover:bg-muted transition-smooth"
              aria-label="Close modal"
            >
              <Icon name="X" size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 md:p-6">
            <div className="flex items-center gap-4 p-4 bg-muted/30 rounded-lg mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name="Package" size={32} className="text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-1">
                  {item?.productName}
                </h3>
                <div className="flex items-center gap-2">
                  <span className={`px-3 py-1 rounded-md text-sm font-medium ${expiryStatus?.color}`}>
                    {expiryStatus?.status}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    Lot: {item?.lotNumber}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {detailSections?.map((section, sectionIndex) => (
                <div key={sectionIndex}>
                  <h4 className="text-sm font-heading font-semibold text-foreground mb-3 flex items-center gap-2">
                    <div className="w-1 h-4 bg-primary rounded-full" />
                    {section?.title}
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {section?.items?.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-start gap-3 p-3 bg-background border border-border rounded-lg">
                        <div className="w-8 h-8 bg-muted rounded-md flex items-center justify-center flex-shrink-0">
                          <Icon name={item?.icon} size={16} className="text-muted-foreground" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-muted-foreground mb-1">{item?.label}</p>
                          <p className="text-sm font-medium text-foreground break-words">{item?.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Icon name="Info" size={20} className="text-primary flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-sm font-medium text-foreground mb-1">FEFO Compliance</h5>
                  <p className="text-sm text-muted-foreground">
                    This item follows First Expired First Out (FEFO) protocol. Items with earlier expiry dates will be automatically prioritized for dispatch.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 p-4 md:p-6 border-t border-border bg-muted/30">
            <Button
              variant="outline"
              iconName="Printer"
            >
              Print Label
            </Button>
            <Button
              variant="default"
              iconName="Download"
            >
              Export Details
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ItemDetailsModal;