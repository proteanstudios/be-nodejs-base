import c from "config";
import { DeliveryStatus } from "../enum/common";
import messages from "./validate-message";

export const HTTP_RESPONSE = {
  COMMON: {
    SUCCESS: {
      message: 'Success',
      code: 200,
    },
    CREATED: {
      message: 'Create Success',
      code: 201,
    },
    BAD_REQUEST: {
      message: 'Bad Request',
      code: 400,
    },
    UNAUTHORIZED: {
      message: 'Unauthorized',
      code: 401,
    },
    FORBIDDEN: {
      message: 'Forbidden',
      code: 403,
    },
    NOT_FOUND: {
      message: 'Not Found',
      code: 404,
    },
    INTERNAL_SERVER_ERROR: {
      message: 'Internal Server Error',
      code: 500,
    },
    ALREADY_EXISTS: {
      message: 'Already Exists',
      code: 409,
    },
  },

  FILE: {
    REQUIRED: {
      message: 'File Is Required',
      code: 39000,
    },
    EXT_INVALID: {
      message: 'Extension Invalid',
      code: 39001,
    },
    UPLOAD_SUCCESS: {
      MESSAGE: 'Upload file successful',
      CODE: 39002,
    },
    UPLOAD_FAIL: {
      MESSAGE: 'Upload file failed',
      CODE: 39003,
    },
  },

  AUTH: {
    LOGIN_SUCCESS: {
      message: 'Login Success',
      code: 10000,
    },
    INVALID_API_KEY: {
      message: 'Invalid Api Key',
      code: 10003,
    },
    ACCOUNT_NOT_FOUND: {
      message: 'Account not activated by admin or not registered',
      code: 10004,
    },
    INCORRECT: {
      message: 'The data you entered is not correct. Please review it',
      code: 10005,
    },
    INVALID_CODE: {
      message: 'The authorization code is invalid or has expired',
      code: 10006,
    },
    ALREADY_EXISTS_AND_DELETED: {
      message: 'Your account already exists and has been deleted.',
      code: 10007,
    },
  },

  ACCOUNT: {
    CREATED: {
      message: 'Create Account Success',
      code: 13000,
    },
    NOT_FOUND: {
      message: 'Account not found',
      code: 13001,
    },
    EMAIL_ALREADY_EXISTS: {
      message: 'Email already exists',
      code: 13002,
    },
  },

  USER: {
    GET_LIST_SUCCESS: {
      message: 'Get List Accounts Successful',
      code: 14000,
    },
    CREATED: {
      message: 'Create Account Successful',
      code: 14001,
    },
    INVALID_EMAIL: {
      message: 'Email Already Exists',
      code: 14002,
    },
    GET_USER_BY_ID: {
      message: 'Get Account By ID Successful',
      code: 14003,
    },
    NOT_FOUND: {
      message: 'Account Not Found',
      code: 14004,
    },
    UPDATE_BY_ID: {
      message: 'Update Account By ID Successful',
      code: 14005,
    },
    DELETE: {
      message: 'Accounts Deleted Successfully',
      code: 14006,
    },
    UPDATE_FAIL: {
      message: 'Update account fail.',
      code: 14007,
    },
    CREATE_FAIL: {
      message: 'Got error when create user',
      code: 14008
    }
  }
  ,

  TASK: {
    GET_LIST_SUCCESS: {
      message: 'Get List Tasks Successful',
      code: 15000
    },
    CREATED: {
      message: 'Create Task Successful',
      code: 15001
    },
    NOT_FOUND: {
      message: 'Task Not Found',
      code: 15004
    },
    UPDATE_SUCCESS: {
      message: 'Update Task Successful',
      code: 15005
    },
    DELETE_SUCCESS: {
      message: 'Delete Task Successful',
      code: 15006
    },
    ADD_FILES_TO_TASK_SUCCESS: {
      message: 'Add Files To Task Successful',
      code: 15007
    },
    GET_BY_ID: {
      message: 'Get Task By Id Successful',
      code: 15008
    },
  },

  TAG: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Tags Successful',
      code: 16000
    },
    CREATED: {
      message: 'Create Tag Successful',
      code: 16001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Tag By ID Successful',
      code: 16003,
    },
    NOT_FOUND: {
      message: 'Tag Not Found',
      code: 16004
    },
    UPDATE_SUCCESS: {
      message: 'Update Tag Successful',
      code: 16005
    },
    DELETE_SUCCESS: {
      message: 'Delete Tag Successful',
      code: 16006
    },
    ALREADY_EXISTS: {
      message: 'Tag Already Exists',
      code: 16007,
    },
  },

  CUSTOMER: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Customers Successful',
      code: 17000
    },
    CREATED: {
      message: 'Create Customer Successful',
      code: 17001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Customer By ID Successful',
      code: 17003,
    },
    NOT_FOUND: {
      message: 'Customer Not Found',
      code: 17004
    },
    UPDATE_SUCCESS: {
      message: 'Update Customer Successful',
      code: 17005
    },
    DELETE_SUCCESS: {
      message: 'Delete Customer Successful',
      code: 17006
    },
    INCORRECT: {
      message: 'Incorrect customer ID',
      code: 17007,
    },
  },

  QUOTE: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Quotes Successful',
      code: 18000
    },
    CREATED: {
      message: 'Create Quote Successful',
      code: 18001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Quote By ID Successful',
      code: 18003,
    },
    NOT_FOUND: {
      message: 'Quote Not Found',
      code: 18004
    },
    UPDATE_SUCCESS: {
      message: 'Update Quote Successful',
      code: 18005
    },
    DELETE_SUCCESS: {
      message: 'Delete Quote Successful',
      code: 18006
    },
  },

  OPPORTUNITY_MARK_LOST: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Opportunity Mark Losts Successful',
      code: 19000
    },
    CREATED: {
      message: 'Create Opportunity Mark Lost Successful',
      code: 19001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Opportunity Mark Lost By ID Successful',
      code: 19003,
    },
    NOT_FOUND: {
      message: 'Opportunity Mark Lost Not Found',
      code: 19004
    },
    UPDATE_SUCCESS: {
      message: 'Update Opportunity Mark Lost Successful',
      code: 19005
    },
    DELETE_SUCCESS: {
      message: 'Delete Opportunity Mark Lost Successful',
      code: 19006
    },
  },

  PRODUCT: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Products Successful',
      code: 20000
    },
    CREATED: {
      message: 'Create Product Successful',
      code: 20001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Product By ID Successful',
      code: 20003,
    },
    NOT_FOUND: {
      message: 'Product Not Found',
      code: 20004
    },
    UPDATE_SUCCESS: {
      message: 'Update Product Successful',
      code: 20005
    },
    DELETE_SUCCESS: {
      message: 'Delete Product Successful',
      code: 20006
    },
    DELETE_LOGO_SUCCESS: {
      message: 'Delete Logo Successful',
      code: 20007
    },
    DELETE_IMAGE_SUCCESS: {
      message: 'Delete Additional Image Successful',
      code: 20008
    },
  },

  PRODUCT_TYPE: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Product Types Successful',
      code: 21000
    },
    CREATED: {
      message: 'Create Product Type Successful',
      code: 21001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Product Type By ID Successful',
      code: 21003,
    },
    NOT_FOUND: {
      message: 'Product Type Not Found',
      code: 21004
    },
    UPDATE_SUCCESS: {
      message: 'Update Product Type Successful',
      code: 21005
    },
    DELETE_SUCCESS: {
      message: 'Delete Product Type Successful',
      code: 21006
    },
  },

  CUSTOMER_SCHEDULE: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Lead Schedules Successful',
      code: 21000
    },
    CREATED: {
      message: 'Create Lead Schedule Successful',
      code: 21001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Lead Schedule By ID Successful',
      code: 21003,
    },
    NOT_FOUND: {
      message: 'Lead Schedule Not Found',
      code: 21004
    },
    UPDATE_SUCCESS: {
      message: 'Update Lead Schedule Successful',
      code: 21005
    },
    DELETE_SUCCESS: {
      message: 'Delete Lead Schedule Successful',
      code: 21006
    },
  },

  DEAL: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Deals Successful',
      code: 22000
    },
    CREATED: {
      message: 'Create Deal Successful',
      code: 22001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Deal By ID Successful',
      code: 22003,
    },
    NOT_FOUND: {
      message: 'Deal Not Found',
      code: 22004
    },
    UPDATE_SUCCESS: {
      message: 'Update Deal Successful',
      code: 22005
    },
    DELETE_SUCCESS: {
      message: 'Delete Deal Successful',
      code: 22006
    },
    INCORRECT: {
      message: 'Incorrect Deal ID',
      code: 22007,
    },
  },

  QUOTE_ITEM: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Quote Items Successful',
      code: 23000
    },
    CREATED: {
      message: 'Create Quote Item Successful',
      code: 23001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Quote Item By Quote ID Successful',
      code: 23003,
    },
    NOT_FOUND: {
      message: 'Quote Item Not Found',
      code: 23004
    },
    UPDATE_SUCCESS: {
      message: 'Update Quote Item Successful',
      code: 23005
    },
    DELETE_SUCCESS: {
      message: 'Delete Quote Item Successful',
      code: 23006
    },
    ALREADY_EXISTS: {
      message: 'Quote Item Already Exists',
      code: 23009,
    },
  },

  PAYMENT: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Payments Successful',
      code: 24000
    },
    CREATED: {
      message: 'Create Payment Successful',
      code: 24001
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Payment By Quote ID Successful',
      code: 24003,
    },
    NOT_FOUND: {
      message: 'Payment Not Found',
      code: 24004
    },
    UPDATE_SUCCESS: {
      message: 'Update Payment Successful',
      code: 24005
    },
    DELETE_SUCCESS: {
      message: 'Delete Payment Successful',
      code: 24006
    },
    ALREADY_EXISTS: {
      message: 'Payment Already Exists',
      code: 24009,
    },
    NOT_PRIMARY: {
      message: 'The quote is not primary; please only make payments based on the primary quote.',
      code: 24010,
    },
    ITEM_NOT_FOUND: {
      message: 'No items have been created in the quote yet.',
      code: 24011,
    },
  },

  SERVICE: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Services Successful',
      code: 25000,
    },
    CREATED: {
      message: 'Create Service Successful',
      code: 25001,
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Service By ID Successful',
      code: 25003,
    },
    NOT_FOUND: {
      message: 'Service Not Found',
      code: 25004,
    },
    UPDATE_SUCCESS: {
      message: 'Update Service Successful',
      code: 25005,
    },
    DELETE_SUCCESS: {
      message: 'Delete Service Successful',
      code: 25006,
    },
  },

  SALES_ORDER: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Sales Orders Successful',
      code: 26000,
    },
    CREATED: {
      message: 'Create Sales Order Successful',
      code: 26001,
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Sales Order By ID Successful',
      code: 26003,
    },
    NOT_FOUND: {
      message: 'Sales Order Not Found',
      code: 26004,
    },
    UPDATE_SUCCESS: {
      message: 'Update Sales Order Successful',
      code: 26005,
    },
    DELETE_SUCCESS: {
      message: 'Delete Sales Order Successful',
      code: 26006,
    },
    GET_BY_CUSTOMER_ID_SUCCESS: {
      message: 'Get Sales Order By Customer ID Successful',
      code: 26007,
    },
  },
  PRODUCT_INVENTORY: {
    NOT_FOUND: {
      message: 'Product Inventory Not Found',
      code: 27001,
    },
    GET_LIST_SUCCESS: {
      message: 'Get List of Product Inventories Successful',
      code: 27002,
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Product Inventory By ID Successful',
      code: 27003,
    },
    CREATED: {
      message: 'Create Product Inventory Successful',
      code: 27004,
    },
    UPDATE_SUCCESS: {
      message: 'Update Product Inventory Successful',
      code: 27005,
    },
    DELETE_SUCCESS: {
      message: 'Delete Product Inventory Successful',
      code: 27006,
    },
    DELETE_IMAGE_SUCCESS: {
      message: 'Delete Product Inventory Image Successful',
      code: 27007,
    },
  },
  SCHEDULE: {
    NOT_FOUND: {
      message: 'Schedule Not Found',
      code: 28001,
    },
    GET_LIST_SUCCESS: {
      message: 'Get List of Schedule Successful',
      code: 28002,
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Schedule By ID Successful',
      code: 28003,
    },
    CREATED: {
      message: 'Create Schedule Successful',
      code: 28004,
    },
    UPDATE_SUCCESS: {
      message: 'Update Schedule Successful',
      code: 28005,
    },
    DELETE_SUCCESS: {
      message: 'Delete Schedule Successful',
      code: 28006,
    },
  },
  ORDERING_STORE: {
    NOT_FOUND: {
      message: 'Ordering Store Not Found',
      code: 29001,
    },
    GET_LIST_SUCCESS: {
      message: 'Get List of Ordering Store Successful',
      code: 29002,
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Ordering Store By ID Successful',
      code: 29003,
    },
    CREATED: {
      message: 'Create Ordering Store Successful',
      code: 29004,
    },
    UPDATE_SUCCESS: {
      message: 'Update Ordering Store Successful',
      code: 29005,
    },
    DELETE_SUCCESS: {
      message: 'Delete Ordering Store Successful',
      code: 29006,
    },
  },
  DELIVERY_STORE: {
    NOT_FOUND: {
      message: 'Delivery Store Not Found',
      code: 30001,
    },
    GET_LIST_SUCCESS: {
      message: 'Get List of Delivery Store Successful',
      code: 30002,
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Delivery Store By ID Successful',
      code: 30003,
    },
    CREATED: {
      message: 'Create Delivery Store Successful',
      code: 30004,
    },
    UPDATE_SUCCESS: {
      message: 'Update Delivery Store Successful',
      code: 30005,
    },
    DELETE_SUCCESS: {
      message: 'Delete Delivery Store Successful',
      code: 30006,
    },
  },
  DEALERSHIP_STEP: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Dealership Steps Successful',
      code: 31000,
    },
    CREATED: {
      message: 'Create Dealership Step Successful',
      code: 31001,
    },
    UPDATED: {
      message: 'Update Dealership Step Successful',
      code: 31002,
    },
    DELETED: {
      message: 'Delete Dealership Step Successful',
      code: 31003,
    },
    NOT_FOUND: {
      message: 'Dealership Step Not Found',
      code: 31004,
    },
    UPDATE_FAIL: {
      message: 'Update Dealership Step Failed',
      code: 31005,
    }
  },
  DEALERSHIP: {
    GET_LIST_SUCCESS: {
      message: 'Get List of Dealerships Successful',
      code: 31000,
    },
    NOT_FOUND: {
      message: 'Dealership Not Found',
      code: 31001,
    },
    CREATED: {
      message: 'Create Dealership Successful',
      code: 31002,
    },
    UPDATE_SUCCESS: {
      message: 'Update Dealership Successful',
      code: 31003,
    },
    DELETE_SUCCESS: {
      message: 'Delete Dealership Successful',
      code: 31004,
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Dealership By ID Successful',
      code: 31005,
    },
  },
  STEP: {
    NOT_FOUND: {
      message: 'Step Not Found',
      code: 32001,
    },
    GET_LIST_SUCCESS: {
      message: 'Get List of Steps Successful',
      code: 32002,
    },
    CREATED: {
      message: 'Create Step Successful',
      code: 32003,
    },
    UPDATE_SUCCESS: {
      message: 'Update Step Successful',
      code: 32004,
    },
    GET_BY_ID_SUCCESS: {
      message: 'Get Step By ID Successful',
      code: 32005,
    },
    DELETE_SUCCESS: {
      message: 'Delete Step Successful',
      code: 32006,
    },
    DELETE_ERROR: {
      message: 'An error occurred while deleting step',
      code: 32007
    },
    GET_LIST_SUCCESS_BY_DEALERSHIP: {
      message: 'Get List of Steps by dealership Successful',
      code: 32008,
    },
  },
  PERMISSION: {
    GET_LIST_SUCCESS: {
      code: 200,
      message: 'Get permissions list successfully'
    },
  },
  VEHICLE: {
    NOT_FOUND: {
      message: 'Vehicle Not Found',
      code: 33001,
    },
    STOCK_ALREADY_EXISTS: {
      message: 'Vehicle Already Exists with this stock code.',
      code: 33002,
    },
    NO_VEHICLES_IN_STEP: {
      message: 'There are no vehicles in this step.',
      code: 33003,
    },
    CANT_MOVE_TO_NEXT_STEP: {
      message: `Vehicle already in step, can't move.`,
      code: 33004
    },
    STILL_HAVE_VEHICLE_IN_STEP: {
      message: `Still have vehicle in step, can't delete.`,
      code: 33005
    },
    VIN_ALREADY_EXISTS: {
      message: 'Vehicle Already Exists with this vin.',
      code: 33006,
    },
    ALREADY_EXISTS: {
      message: 'Vehicle Already Exists.',
      code: 33007,
    },
    GET_LIST_SUCCESS: {
      message: 'Get list vehicle success',
      code: 33008
    },
    ALL_VEHICLES_IN_DELIVERY_LOG: {
      message: 'All vehicles have already in delivery log',
      code: 33009
    },
    CREATE_FAIL: {
      message: 'Vehicle create fail',
      code: 33010
    }
  },
  TIMELINE: {
    NOT_FOUND: {
      message: 'Timeline not found',
      code: 34001,
    },
    DONT_HAVE_PERMISSION: {
      message: `You can't move this step, ask the admin.`,
      code: 34002,
    },
    EMPTY_TIMELINE: {
      message: 'Your dealership does not have any timeline.',
      code: 34003,
    }
  },
  STEP_RULE: {
    NOT_FOUND: {
      message: 'You do not have permission to view this step',
      code: 35001,
    },
    DONT_HAVE_PERMISSION_TO_EDIT: {
      message: 'You do not have permission to edit or move this step',
      code: 35002,
    },
    DONT_HAVE_PERMISSION_TO_VIEW: {
      message: 'You do not have permission to view this vehicle detail',
      code: 35003,
    }
  },
  DELIVERY_LOG: {
    NOT_FOUND_DEALERSHIP_ID: {
      message: 'You are not a admin dealership!',
      code: 36001,
    },
    EMPTY_LOG: {
      message: 'Your dealership does not have any delivery logs.',
      code: 36002,
    },
    SUCCESS: {
      message: 'Get delivery logs by dealership id success.',
      code: 36003,
    },
    ERROR: {
      message: 'Error occured while getting delivery logs.',
      code: 36004,
    },
    PICK_TIME_ERROR: {
      message: 'Time invalid',
      code: 36005
    },
    NOT_FOUND: {
      message: `Can't find delivery log with this id`,
      code: 36006
    },
    UPDATE_FAIL: {
      message: 'Update log fail with id',
      code: 36007
    },
    UPDATE_SUCCESS: {
      message: 'Update successfully',
      code: 36008
    },
    CANT_CHANGE_TO_UN_APPROVED: {
      message: `Can't change from Approved to Unapproved!`,
      code: 36009
    },
    DEALTYPE_INVALID: {
      message: 'Deal type is invalid',
      code: 36010
    },
    CREATE_FAIL: {
      message: 'Create Delivery log fail',
      code: 36011
    },
    ALREADY_EXISTED: {
      messages: 'This vehicle had delivery log',
      code: 36012
    },
    DELETE_FAIL: {
      message: 'Delete Delivery log fail',
      code: 36013
    },
    DELETE_SUCCESS: {
      message: 'Delete Delivery log success',
      code: 36014
    }
  },
  STATE: {
    NOT_FOUND_STATE: {
      message: `Can't find state with this id`,
      code: 37001
    },
    UPDATE_STATE_FAIL: {
      message: `Can't update state`,
      code: 37002
    },
    UPDATE_STATE_SUCCESS: {
      message: 'Update state successfully',
      code: 37003
    },
    NOT_FOUND_LIST_STATE: {
      message: 'List state not found',
      code: 37004
    },
    INVALID_TRANSITION: {
      message: `Can't move state`,
      code: 37005
    },
    ALREADY_ACTIVED: {
      message: 'State has already been actived',
      code: 37006
    },
    CLOSE_STATE_CIRCLE: {
      message: `This log has already been changed to ${DeliveryStatus.OUT}, can't change anymore`,
      code: 37007
    }
  },
  COMMENT: {
    NOT_FOUND_COMMENT_BY_LOG: {
      message: `Can't find any comment by log id`,
      code: 38001
    },
    INVALID_COMMENT_ID: {
      message: 'Comment invalid',
      code: 38002
    }
  },
  ADD_ONS: {
    NOT_FOUND_BY_LOG: {
      message: `Can't find any add ons by log id`,
      code: 40001
    },
    INVALID_UNIT_ID: {
      message: 'Shield unit invalid',
      code: 40002
    },
    CREATE_FAIL: {
      message: 'Create message fail',
      code: 40003
    },
    CREATE_SUCCESS: {
      message: 'Create message success',
      code: 40004
    },
    EXISTED_UNIT: {
      message: 'This add ons existed',
      code: 40005
    },
    EMPTY_ADD_ONS: {
      message: 'Your dealership doesnt have any add ons',
      code: 40006
    },
    NOT_FOUND: {
      message: `Can't find add ons by id`,
      code: 40007
    },
    UPDATE_SUCCESS: {
      message: 'Update add ons success',
      code: 40008
    },
    UPDATE_FAIL: {
      message: 'Update add ons fail',
      code: 40009
    },
    DELETE_SUCCESS: {
      message: 'Delete add ons success',
      code: 40010
    },
    DELETE_FAIL: {
      message: 'Delete add ons fail',
      code: 40011
    },
    EXIST_VALUE_IN_LOG: {
      message: `There still have value of add ons in some delivery log, can't delete!`,
      code: 40012
    }
  },
    
  DEALTYPE: {
    NO_DATA: {
      message: "Don't have any dealtype in your system!",
      code: 41000
    },
    NO_DATA_IN_DEALERSHIP: {
      message: "Your dealership doesn't have any dealtype!",
      code: 41001
    },
    NOT_FOUND: {
      message: "Not found dealtype with this id!",
      code: 41002
    },
    CREATE_FAIL: {
      message: "Can't create dealtype!",
      code: 41003
    },
    UPDATE_FAIL: {
      message: "Can't update dealtype!",
      code: 41004
    },
    ALREADY_EXISTED: {
      message: "This dealtype has already existed!",
      code: 41005
    },
    DELETE_FAIL: {
      message: "Can't delete dealtype!",
      code: 41006
    }
  },

  SHOWROOM: {
    NO_DATA: {
      message: "Don't have any showroom in your system!",
      code: 51000
    },
    NO_DATA_IN_DEALERSHIP: {
      message: "Your dealership doesn't have any showroom!",
      code: 51001
    },
    NOT_FOUND: {
      message: "Not found showroom with this id!",
      code: 51002
    },
    CREATE_FAIL: {
      message: "Can't create showroom!",
      code: 51003
    },
    UPDATE_FAIL: {
      message: "Can't update showroom!",
      code: 51004
    },
    ALREADY_EXISTED: {
      message: "This showroom has already existed!",
      code: 51005
    },
    DELETE_FAIL: {
      message: "Can't delete showroom!",
      code: 51006 
    }
  }

};