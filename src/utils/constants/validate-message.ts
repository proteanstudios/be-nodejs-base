import { env } from 'process';
import value from './validate-value';
import { YES_NO_ENUM } from '../enum/common';

// type MessageValue = string | ((index?: number) => string);
const messages: {
  [category: string]: {
    [key: string]: {
      [errorType: string]: string; 
        // MessageValue;
    };
  }
} = {
    vehicles: { //trong url la /api/vehicles/
      id: {
        'number.base': 'Vehicle ID must be a number.',
        'any.required': 'Vehicle ID is required.',
      },
      dealershipStepId: {
        'number.base': 'Dealership Step ID must be a number.',
        'any.required': 'Dealership Step ID is required.',
      },
      stock: {
        'string.empty': 'Stock number is required.',
        'any.required': 'Stock number is required.',
        'string.max': `Stock number must be less than or equal to ${value.vehicles.stock.maxLength} characters long.`,
        'string.min': `Stock number must be more than or equal to ${value.vehicles.stock.minLength} characters long.`,
        // 'string.pattern.spaces': 'Stock number cannot contain spaces.',
        // 'string.pattern.emojis': 'Stock number cannot contain emojis.',
        // 'string.pattern.html': 'Stock number cannot contain HTML/CSS.',
        'string.pattern.invalid': `Stock number cannot contain `,
        'string.pattern.mix.invalid': `Stock number cannot contain `
      },
      vinId: {
        'string.invalid': 'VIN is invalid.',
        'string.empty': 'VIN is required.',
        'any.required': 'VIN is required.',
        'string.max': `VIN must be less than or equal to ${value.vehicles.vinId.maxLength} characters long.`,
        'string.min': `VIN must be more than or equal to ${value.vehicles.vinId.minLength} characters long.`,
        // 'string.pattern.spaces': 'VIN number cannot contain spaces',
        // 'string.pattern.emojis': 'VIN number cannot contain emojis.',
        // 'string.pattern.html': 'VIN number cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `VIN cannot contain `
      },
      usedVehicle: {
        'string.empty': 'Used vehicle status is required.',
        'any.required': 'Used vehicle status is required.',
      },
      make: {
        'string.empty': 'Make is required.',
        'any.required': 'Make is required.',
        'string.max': `Make must be less than or equal to ${value.vehicles.make.maxLength} characters long.`,
        'string.min': `Make must be more than or equal to ${value.vehicles.make.minLength} characters long.`,
        // 'string.pattern.emojis': 'Make cannot contain emojis.',
        // 'string.pattern.html': 'Make cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Make cannot contain `
      },
      model: {
        'string.empty': 'Model is required.',
        'any.required': 'Model is required.',
        'string.max': `Model must be less than or equal to ${value.vehicles.model.maxLength} characters long.`,
        'string.min': `Model must be more than or equal to ${value.vehicles.model.minLength} characters long.`,
        // 'string.pattern.emojis': 'Model cannot contain emojis.',
        // 'string.pattern.html': 'Model cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Model cannot contain `
      },
      year: {
        'number.base': 'Year must be a number.',
        'any.required': 'Year is required.',
        // 'number.min': `Year must be greater than or equal to ${value.vehicles.year.min}.`,
        'number.max': `Year must be less than or equal to ${value.vehicles.year.max}.`,
        // 'string.pattern.spaces': 'Year cannot contain spaces.',
        // 'string.pattern.emojis': 'Year cannot contain emojis.',
        // 'string.pattern.html': 'Year cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Year cannot contain `
      },
      exteriorColor: {
        'string.empty': 'Exterior color is required.',
        'any.required': 'Exterior color is required.',
        'string.max': `Exterior color must be less than or equal to ${value.vehicles.exteriorColor.maxLength} characters long.`,
        'string.min': `Exterior color must be more than or equal to ${value.vehicles.exteriorColor.minLength} characters long.`,
        'string.pattern.mix.invalid': 'Exterial Color cannot contain '
      },
      odo: {
        'number.base': 'ODO must be a number.',
        'any.required': 'ODO value is required.',
        'number.min' : `ODO value must be greater than or equal to ${value.vehicles.odo.min}.`,
        'number.max' : `ODO value must be less than or equal to ${value.vehicles.odo.max}.`,
        // 'string.pattern.spaces': 'ODO number cannot contain spaces.',
        // 'string.pattern.emojis': 'ODO number cannot contain emojis.',
        // 'string.pattern.html': 'ODO number cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `ODO number cannot contain `
      },
      notes: {
        'string.empty': 'Notes cannot be empty.',
        'string.max': `Notes must be less than or equal to ${value.note.maxLength} characters long.`,
        'string.min': `Notes must be more than or equal to ${value.note.minLength} characters long.`,
        // 'string.pattern.emojis': 'Note cannot contain emojis.',
        // 'string.pattern.html': 'Note cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Notes cannot contain `
      },
    },
    users: { //trong url la /api/users
      email: {
        'string.empty': 'Email is required.',
        'string.email': 'Email must be a valid email address.',
        'any.required': 'Email is required.',
        'string.max': `Email must be less than or equal to ${value.users.email.maxLength} characters long.`,
        // 'string.pattern.spaces': 'Email cannot contain spaces.',
        // 'string.pattern.emojis': 'Email cannot contain emojis.',
        // 'string.pattern.html': 'Email cannot contain HTML/CSS.'
        'string.pattern.mix.invalid': `Email cannot contain `
      },
      firstName: {
        'string.empty': 'First name is required.',
        'any.required': 'First name is required.',
        'string.max': `First name must be less than or equal to ${value.users.firstName.maxLength} characters long.`,
        'string.min': `First name must be more than or equal to ${value.users.firstName.minLength} characters long.`,
        // 'string.pattern.emojis': 'First name cannot contain emojis.',
        // 'string.pattern.html': 'First name cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `First name cannot contain `
      },
      lastName: {
        'string.empty': 'Last name is required.',
        'any.required': 'Last name is required.',
        'string.max': `Last name must be less than or equal to ${value.users.lastName.maxLength} characters long.`,
        'string.min': `Last name must be more than or equal to ${value.users.lastName.minLength} characters long.`,
        // 'string.pattern.emojis': 'Last name cannot contain emojis.',
        // 'string.pattern.html': 'Last name cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Last name cannot contain `
      },
      phone: {
        'string.empty': 'Phone number is required.',
        'any.required': 'Phone number is required.',
        'string.max': `Phone number must be less than or equal to ${value.users.phone.maxLength} characters long.`,
        'string.min': `Phone number must be more than or equal to ${value.users.phone.minLength} characters long.`,
        // 'string.pattern.spaces': 'Phone number cannot contain spaces.',
        // 'string.pattern.emojis': 'Phone number cannot contain emojis.',
        // 'string.pattern.html': 'Phone number cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Phone number cannot contain `
      }, 
      password: {
        'string.empty': `Password can't be empty.`,
        'any.required': `Password can't be empty.`,
        'string.max': `Password must be less than or equal to ${value.users.password.maxLength} characters long.`,
        'string.min': `Password must be more than or equal to ${value.users.password.minLength} characters long.`,
        // 'string.pattern.emojis': 'Password cannot contain emojis.',
        // 'string.pattern.spaces': 'Password cannot contain spaces.',
        // 'string.pattern.html': 'Password cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Password cannot contain `
      },
      title: {
        'string.max': `Title must be less than or equal to ${value.users.title.maxLength} characters long.`,
        'string.min': `Title must be more than or equal to ${value.users.title.minLength} characters long.`,
        'string.empty': 'Title is required.',
        // 'string.pattern.emojis': 'Title cannot contain emojis.',
        // // 'string.pattern.spaces': 'Password cannot contain spaces.',
        // 'string.pattern.html': 'Title cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Title cannot contain `
      }
    },
    'dealership-steps': { //trong api la /api/dealership-steps
      order: {
        'number.base': 'Order must be a number.',
        'any.required': 'Order is required.',
        'number.min': `Order must be greater than or equal to ${value.dealershipSteps.order.min}.`,
        // 'string.pattern.spaces': 'Order cannot contain spaces.',
        // 'string.pattern.emojis': 'Order cannot contain emojis.',
        // 'string.pattern.html': 'Order cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Order cannot contain `
      },
      stepTitle: {
        // 'string.empty': (index?: number) => `Step title is required for step #${(index ?? 0) + 1}`,
        // 'any.required': (index?: number) => `Step title is required for step #${(index ?? 0) + 1}`,
        'string.empty': 'Step title is required.',
        'any.required': 'Step title is required.',
        'string.max': `Step title must be less than or equal to ${value.dealershipSteps.stepTitle.maxLength} characters long.`,
        'string.min': `Step title must be more than or equal to ${value.dealershipSteps.stepTitle.minLength} characters long.`,
        // 'string.pattern.spaces': 'Step title cannot contain spaces.',
        // 'string.pattern.emojis': 'Step title cannot contain emojis.',
        // 'string.pattern.html': 'Step title cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Step title cannot contain `
      },
      stepNote: {
        'string.empty': 'Step note is required.',
        'any.required': 'Step note is required.',
        'string.max': `Step note must be less than or equal to ${value.dealershipSteps.stepNote.maxLength} characters long.`,
        'string.min': `Step note must be more than or equal to ${value.dealershipSteps.stepNote.minLength} characters long.`,
        // // 'string.pattern.spaces': 'Step note cannot contain spaces.',
        // 'string.pattern.emojis': 'Step note cannot contain emojis.',
        // 'string.pattern.html': 'Step note cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Step note cannot contain `
      },
    },
    steps: {  //trong api la /api/steps
      title: {
        // 'string.empty': (index?: number) => `Step title is required for step #${(index ?? 0) + 1}`,
        // 'any.required': (index?: number) => `Step title is required for step #${(index ?? 0) + 1}`,
        'string.empty': 'Step title is required.',
        'any.required': 'Step title is required.',
        'string.max': `Step title must be less than or equal to ${value.dealershipSteps.stepTitle.maxLength} characters long.`,
        'string.min': `Step title must be more than or equal to ${value.dealershipSteps.stepTitle.minLength} characters long.`,
        // // 'string.pattern.spaces': 'Step title cannot contain spaces.',
        // 'string.pattern.emojis': 'Step title cannot contain emojis.',
        // 'string.pattern.html': 'Step title cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Step title cannot contain `
      },
      note: {
        'string.empty': 'Step note is required.',
        'any.required': 'Step note is required.',
        'string.max': `Step note must be less than or equal to ${value.dealershipSteps.stepNote.maxLength} characters long.`,
        'string.min': `Step note must be more than or equal to ${value.dealershipSteps.stepNote.minLength} characters long.`,
        // 'string.pattern.base': 'Step note cannot contain spaces, emojis, or HTML/CSS.',
        // // 'string.pattern.spaces': 'Step note cannot contain spaces.',
        // 'string.pattern.emojis': 'Step note cannot contain emojis.',
        // 'string.pattern.html': 'Step note cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Step note cannot contain `
      },
    },
    auth: { //trong api la /api/auth
      firstName: {
        'string.empty': 'First name is required.',
        'any.required': 'First name is required.',
        'string.max': `First name must be less than or equal to ${value.users.firstName.maxLength} characters long.`,
        'string.min': `First name must be more than or equal to ${value.users.firstName.minLength} characters long.`,
        // 'string.pattern.emojis': 'First name cannot contain emojis.',
        // 'string.pattern.html': 'First name cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `First name cannot contain `
      },
      lastName: {
        'string.empty': 'Last name is required.',
        'any.required': 'Last name is required.',
        'string.max': `Last name must be less than or equal to ${value.users.lastName.maxLength} characters long.`,
        'string.min': `Last name must be more than or equal to ${value.users.lastName.minLength} characters long.`,
        // 'string.pattern.emojis': 'Last name cannot contain emojis.',
        // 'string.pattern.html': 'Last name cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Last name cannot contain `
      },
      phoneNumber: {
        'string.empty': 'Phone number is required.',
        'any.required': 'Phone number is required.',
        'string.max': `Phone number must be less than or equal to ${value.users.phone.maxLength} characters long.`,
        'string.min': `Phone number must be more than or equal to ${value.users.phone.minLength} characters long.`,
        // 'string.pattern.spaces': 'Phone number cannot contain spaces.',
        // 'string.pattern.emojis': 'Phone number cannot contain emojis.',
        // 'string.pattern.html': 'Phone number cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Phone number cannot contain `
      },
      address: {
        'string.max': `Address must be less than or equal to ${value.users.address.maxLength} characters long.`,
        // 'string.min': `Address must be more than or equal to ${value.users.address.minLength} characters long.`,
        // 'string.pattern.emojis': 'Address cannot contain emojis.',
        // // 'string.pattern.spaces': 'Password cannot contain spaces.',
        // 'string.pattern.html': 'Address cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Address cannot contain `
      },
      city: {
        'string.max': `City must be less than or equal to ${value.users.city.maxLength} characters long.`,
        // 'string.min': `City must be more than or equal to ${value.users.city.minLength} characters long.`
        // 'string.pattern.emojis': 'City cannot contain emojis.',
        // // 'string.pattern.spaces': 'City cannot contain spaces.',
        // 'string.pattern.html': 'City cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `City cannot contain `
      },
      postalCode: {
        'string.max': `Postal Code must be less than or equal to ${value.users.postalCode.maxLength} characters long.`,
        // 'string.min': `Postal Code must be more than or equal to ${value.users.postalCode.minLength} characters long.`
        // 'string.pattern.emojis': 'Postal Code cannot contain emojis.',
        // // 'string.pattern.spaces': 'Postal Code cannot contain spaces.',
        // 'string.pattern.html': 'Postal Code cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Postal Code cannot contain `
      },
      countryCode: {
        'string.max': `Country must be less than or equal to ${value.users.countryCode.maxLength} characters long.`,
        // 'string.min': `Country must be more than or equal to ${value.users.countryCode.minLength} characters long.`
        // 'string.pattern.emojis': 'Country cannot contain emojis.',
        // // 'string.pattern.spaces': 'Country cannot contain spaces.',
        // 'string.pattern.html': 'Country cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Country cannot contain `
      },
      region: {
        'string.max': `Region must be less than or equal to ${value.users.region.maxLength} characters long.`,
        // 'string.min': `Region must be more than or equal to ${value.users.region.minLength} characters long.`
        // 'string.pattern.emojis': 'Region cannot contain emojis.',
        // // 'string.pattern.spaces': 'Region cannot contain spaces.',
        // 'string.pattern.html': 'Region cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Region cannot contain `
      },
      title: {
        'string.max': `Title must be less than or equal to ${value.users.title.maxLength} characters long.`,
        'string.min': `Title must be more than or equal to ${value.users.title.minLength} characters long.`,
        'string.empty': 'Title is required.',
        // 'string.pattern.emojis': 'Title cannot contain emojis.',
        // // 'string.pattern.spaces': 'Password cannot contain spaces.',
        // 'string.pattern.html': 'Title cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Title cannot contain `
      },
      // type: {
      //   'object.unknown': `Only image ${value.file.image.mimetype} files are allowed.`,
      //   'size.max': `File size must be less than or equal to ${Number(value.file.image.maxSize)/(1024*1024)}MB.`
      // }
    },
    dealerships: {
      title: {
        'string.empty': 'Dealership title is required.',
        'any.required': 'Dealership title is required.',
        'string.max': `Dealership title must be less than or equal to ${value.dealerships.title.maxLength} characters long.`,
        'string.min': `Dealership title must be more than or equal to ${value.dealerships.title.minLength} characters long.`,
        // // 'string.pattern.spaces': 'Dealership title cannot contain spaces.',
        // 'string.pattern.emojis': 'Dealership title cannot contain emojis.',
        // 'string.pattern.html': 'Dealership title cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Dealership title cannot contain `
      },
      location: {
        'string.empty': 'Dealership location is required.',
        'any.required': 'Dealership location is required.',
        'string.max': `Dealership location must be less than or equal to ${value.dealerships.location.maxLength} characters long.`,
        'string.min': `Dealership location must be more than or equal to ${value.dealerships.location.minLength} characters long.`,
        // // 'string.pattern.spaces': 'Dealership location cannot contain spaces.',
        // 'string.pattern.emojis': 'Dealership location cannot contain emojis.',
        // 'string.pattern.html': 'Dealership location cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Dealership location cannot contain `
      },
      description: {
        'string.empty': 'Dealership description is required.',
        'any.required': 'Dealership description is required.',
        'string.max': `Dealership description must be less than or equal to ${value.dealerships.description.maxLength} characters long.`,
        'string.min': `Dealership description must be more than or equal to ${value.dealerships.description.minLength} characters long.`,
        // // 'string.pattern.spaces': 'Dealership description cannot contain spaces.',
        // 'string.pattern.emojis': 'Dealership description cannot contain emojis.',
        // 'string.pattern.html': 'Dealership description cannot contain HTML/CSS.',
        'string.pattern.mix.invalid': `Dealership description cannot contain `
      }
    },
    'add-ons': { //trong /api/add-ons/
      title: {
        'string.empty': 'Title is required.',
        'any.required': 'Title is required.',
        'string.max': `Title must be less than or equal to ${value.shieldUnits.title.maxLength} characters long.`,
        'string.min': `Title must be more than or equal to ${value.shieldUnits.title.minLength} characters long.`,
        // 'string.pattern.spaces': 'Title cannot contain spaces.',
        // 'string.pattern.emojis': 'Title cannot contain emojis.',
        // 'string.pattern.html': 'Title cannot contain HTML/CSS.',
        // 'string.pattern.invalid': `Title cannot contain `,
        'string.pattern.mix.invalid': `Title cannot contain `
      }
    },
    'delivery-logs': { //trong /api/delivery-logs
      'comment': {
        'string.invalid': 'Comment is invalid.',
        // 'string.empty': 'Comment is required.',
        'any.required': 'Comment is required.',
        'string.max': `Comment must be less than or equal to ${value.deliveryLogs.cText.maxLength} characters long.`,
        // 'string.min': `Comment must be more than or equal to ${value.vehicles.vinId.minLength} characters long.`,
        'string.pattern.mix.invalid': `Comment cannot contain `
      },
      'shieldUnit': {
        'string.invalid': 'Add ons message is invalid.',
        // 'string.empty': 'Add ons message is required.',
        'any.required': 'Add ons message is required.',
        'string.max': `Add ons message must be less than or equal to ${value.deliveryLogs.aValue.maxLength} characters long.`,
        // 'string.min': `Add ons message must be more than or equal to ${value.vehicles.vinId.minLength} characters long.`,
        'string.pattern.mix.invalid': `Add ons message cannot contain `
      },
      dealType: {
        'string.invalid': 'Deal type is invalid.',
        // 'string.empty': 'Deal type is required.',
        'any.required': 'Deal type is required.',
        // // 'string.max': `Deal type must be less than or equal to ${value.deliveryLogs.comment.text.maxLength} characters long.`,
        // // 'string.min': `Deal type must be more than or equal to ${value.vehicles.vinId.minLength} characters long.`,
        // 'string.pattern.mix.invalid': `Deal type cannot contain `
      },
      'salesmans.name': {
        'string.empty': 'Salesman name is required.',
        'any.required': 'Salesman name is required.',
        'string.max': `Salesman name must be less than or equal to ${value.deliveryLogs.salesman.maxLength} characters long.`,
        'string.min': `Salesman name must be more than or equal to ${value.deliveryLogs.salesman.minLength} characters long.`,
        'string.pattern.mix.invalid': `Salesman name cannot contain `
      },
      'salesmans.code': {
        'string.empty': 'Salesman code is required.',
        'any.required': 'Salesman code is required.',
        'string.max': `Salesman code must be less than or equal to ${value.deliveryLogs.salesman.maxLength} characters long.`,
        'string.min': `Salesman code must be more than or equal to ${value.deliveryLogs.salesman.minLength} characters long.`,
        'string.pattern.mix.invalid': `Salesman code cannot contain `
      },
      'customerHere': {
        'string.empty': 'Customer-Here state is required.',
        'any.required': 'Customer-Here state is required.',
        'any.only': `Customer-Here state only ${Object.values(YES_NO_ENUM).join(', ')}`,
        'string.pattern.mix.invalid': `Customer-Here state cannot contain `
      },
    },
    file: {
      mimetype: {
        'image.invalid': `Only allow files with ${
          value.file.image.mimetype.map((type: string) => '.' + type.split('/')[1]).join(', ')
        } formats.`,
        'string.base': `Only allow files with ${
          value.file.image.mimetype.map((type: string) => '.' + type.split('/')[1]).join(', ')
        } formats.`,
        'any.only': `Only allow files with ${
          value.file.image.mimetype.map((type: string) => '.' + type.split('/')[1]).join(', ')
        } formats.`,
      },
      size: {
        //o day / (1024^2) la tinh tu don vi kb sang MB
        'size.max': `File size must be less than or equal to ${
          (!isNaN(Number(value.file.image.maxSize)) 
            ? Number(env.FILE_LIMIT_SIZE)
            : 5242880  
          )/(1024 * 1024)
        }MB.`
      }
    },
    dealtypes: {
      name: {
        'string.empty': 'Deal type name is required.',
        'any.required': 'Deal type name is required.',
        'string.max': `Deal type name must be less than or equal to ${value.dealtype.name.maxLength} characters long.`,
        'string.min': `Deal type name must be more than or equal to ${value.dealtype.name.minLength} characters long.`,
        'string.pattern.mix.invalid': `Deal type name cannot contain `
      }
    },
    showrooms: {
      name: {
        'string.empty': 'Showroom name is required.',
        'any.required': 'Showroom name is required.',
        'string.max': `Showroom name must be less than or equal to ${value.showroom.name.maxLength} characters long.`,
        'string.min': `Showroom name must be more than or equal to ${value.showroom.name.minLength} characters long.`,
        'string.pattern.mix.invalid': `Showroom name cannot contain `
      }
    }
  };

  
  
  export default messages;