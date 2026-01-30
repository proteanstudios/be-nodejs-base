export enum BusinessFileEnum {
  AVATAR = 'AVATAR_ACCOUNT',
  INVENTORY_IMAGE = 'INVENTORY_IMAGE',
  FRANCHISEE_IMAGE = 'FRANCHISEE_IMAGE',
  TASK_FILE = 'TASK_FILE',
  PRODUCT_IMAGE = 'PRODUCT_IMAGE',
  PRODUCT_LOGO = 'PRODUCT_LOGO',
  PRODUCT_ADDITIONAL_IMAGE = 'PRODUCT_ADDITIONAL_IMAGE',
  ADDONS_IMAGE = 'ADDONS_IMAGE'
}

export enum ResolutionEnum {
  FULL_HD = '1920x1080',
  HD = '1280x720',
}

export enum QuoteStatus {
  COMPLETED = 'Completed',
  ARCHIVED = 'Archived',
  OPPORTUNITY = 'Opportunity',
  LEAD = 'Lead',
};

export enum CustomerStatus {
  NEW = 'New',
  CONTACTED = 'Contacted',
  SCHEDULED = 'Scheduled',
};

export enum DealStatus {
  LEAD = 'lead',
  OPPORTUNITY = 'opportunity',
  QUOTED = 'quoted',
  WON = 'won',
  PENDING_SITE_CHECK = 'pending_measure',
  ORDERED = 'ordered',
  PENDING_INSTALLATION = 'install_in_progress',
  INSTALLED = 'installed',
};

export enum ScheduleActivityType {
  SALES_CONSULT = 'Sales Consult',
  MEASURE = 'Measure',
  INSTALL_RETURN = 'Install Return',
  INSTALL = 'Install',
};

export enum PaymentTypeEnum {
  DEPOSIT = 'Deposit',
  REFUND = 'Refund',
};

export enum PaymentMethodEnum {
  NONE = 'None',
  CASH = 'Cash',
  CREDIT_CARD = 'Credit Card',
  CHECK = 'Check',
  ZELLE = 'Zelle',
};

export enum BusinessFileEnum {
  INVENTORY_BARCODE = 'INVENTORY_BARCODE',
};

export enum SchedulePriority {
  LOW = 1,
  MEDIUM = 2,
  HIGHT = 3,
};

export enum UsedVehicleStatus {
  USED = 'used',
  NEW = 'new'
}

export enum ImageTypeEnum {
  TITLE = 'title',
  DETAIL = 'detail'
}

export enum DeliveryDealType {
  CASH = 'CASH',
  FINANCE = 'FINANCE',
  PAPER_DEAL_NO_CUSTOMER = 'PAPER_DEAL_NO_CUSTOMER',
  PAPER_DELIVERY_RUSH = 'PAPER_DELIVERY_RUSH',
  NON_WAITER = 'NON_WAITER'
}

export enum DeliveryRole {
  ADMIN_MANAGER = 'ADMIN_MANAGER',
  FINANCE = 'FINANCE',
  DETAIL_WASH = 'DETAIL_WASH',
  SALES = 'SALES',
  DELIVERY = 'DELIVERY',
  SERVICE = 'SERVICE'
}

export enum DeliveryStatus {
  AT = 'at',
  IN = 'in',
  OUT = 'out'
}

export enum IMAGEVALID {
  JPEG = 'jpeg',
  JPG = 'jpg',
  PNG = 'png'
}

export enum YES_NO_ENUM {
  YES = "Yes",
  NO = "No"
}