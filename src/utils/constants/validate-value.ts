// const noSpaces = /^\S*$/;
// const noEmoji = /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF\uDC00-\uDFFF]|[\u200D\uFE0F])/;
// const noHTML = /<\/?[^>]+(>|$)/g;
// const noEmojiNoHTMLNoSpaces = /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF][\uDC00-\uDFFF]|[\u200D\uFE0F])|<\/?[^>]+(>|$)|\s/;
// const noEmojiOrHTML = /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF\uDC00-\uDFFF]|[\u200D\uFE0F]|<\/?[^>]+(>|$))/;
// const noEmojiOrHTML = /([\u2700-\u27BF]|[\uE000-\uF8FF]|[\uD83C-\uDBFF][\uDC00-\uDFFF]|[\u200D\uFE0F]|<\/?[^>]+>)/;
import regex from './regex-pattern';
import { IMAGEVALID } from "../enum/common";
import { FILE_MIME_TYPE_FORMAT } from "./common";
import { env } from "process";
const value = {
    vehicles: {
        vinId: {
            maxLength: 20,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis, 
                noSpaces: regex.spaces, 
                noHTML: regex.html
            }
        },
        stock: {
            maxLength: 20,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis, 
                noSpaces: regex.spaces, 
                noHTML: regex.html
            }
        },
        year: {
            max: new Date().getFullYear() + 1,
            min: 1900,
            // regex: onlyNotSpaces
        },
        make: {
            maxLength: 100,
            minLength: 1,
        },
        model: {
            maxLength: 100,
            minLength: 1,
        },
        odo: {
            min: 1,
            max: 10000000,
            // regex: onlyNotSpaces
        },
        exteriorColor: {
            maxLength: 100,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis, 
                // noSpaces: regex.spaces, 
                noHTML: regex.html
            }
        },
    },
    note: {
        minLength: 1,
        maxLength: 50,
    },
    users: {
        firstName: {
            maxLength: 100,
            minLength: 1,
        },
        lastName: {
            maxLength: 100,
            minLength: 1,
        },
        phone: {
            maxLength: 20,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis, 
                noSpaces: regex.spaces, 
                noHTML: regex.html
            }
        },
        email: {
            maxLength: 255,
            regex: {
                noEmoji: regex.emojis, 
                noSpaces: regex.spaces, 
                noHTML: regex.html
            }
        },
        password: {
            maxLength: 20,
            minLength: 8,
            regex: {
                noEmoji: regex.emojis, 
                noSpaces: regex.spaces, 
                noHTML: regex.html
            }
        },
        title: {
            maxLength: 100,
            minLength: 1
        },
        address: {
            maxLength: 200,
            regex: {
                noEmoji: regex.emojis,
                noHTML: regex.html
            }
        },
        city: {
            maxLength: 100,
            regex: {
                noEmoji: regex.emojis,
                noHTML: regex.html
            }
        },
        postalCode: {
            maxLength: 10,
            regex: {
                noEmoji: regex.emojis,
                noHTML: regex.html
            }
        },
        countryCode: {
            maxLength: 100,
            regex: {
                noEmoji: regex.emojis,
                noHTML: regex.html
            }
        },
        region: {
            maxLength: 100,
            regex: {
                noEmoji: regex.emojis,
                noHTML: regex.html
            }
        }
    },
    dealershipSteps: {
        order: {
            min: 1
        },
        stepTitle: {
            maxLength: 255,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis, 
                // noSpaces: regex.spaces, 
                noHTML: regex.html
            }
        },
        stepNote: {
            maxLength: 255,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis, 
                // noSpaces: regex.spaces, 
                noHTML: regex.html
            }
        }
    },
    dealerships: {
        title: {
            minLength: 1,
            maxLength: 255,
            regex: {
                noEmoji: regex.emojis, 
                noHTML: regex.html
            }
        },
        location: {
            minLength: 1,
            maxLength: 255,
            regex: {
                noEmoji: regex.emojis, 
                noHTML: regex.html
            }
        },
        description: {
            minLength: 1,
            maxLength: 255,
            regex: {
                noEmoji: regex.emojis, 
                noHTML: regex.html
            }
        },
    },
    shieldUnits: {
        title: {
            maxLength: 50,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis, 
                noHTML: regex.html
            }
        }
    },
    deliveryLogs: {
        cText: {
            maxLength: 100,
            regex: {
                noEmoji: regex.emojis,
                noHTML: regex.html
            }
        },
        aValue: {
            maxLength: 100,
            regex: {
                noEmoji: regex.emojis, 
                noHTML: regex.html
            }
        },
        salesman: {
            maxLength: 100,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis, 
                noHTML: regex.html
            }
        }
    },
    file: {
        image: {
            mimetype: [
                FILE_MIME_TYPE_FORMAT.IMAGE.JPEG,
                FILE_MIME_TYPE_FORMAT.IMAGE.JPG,
                FILE_MIME_TYPE_FORMAT.IMAGE.PNG
            ],
            maxSize: !isNaN(Number(env.FILE_LIMIT_SIZE)) 
                ? env.FILE_LIMIT_SIZE
                : '5242880'
        }
    },
    dealtype: {
        name: {
            maxLength: 100,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis,
                noHTML: regex.html
            }
        }
    },
    showroom: {
        name: {
            maxLength: 100,
            minLength: 1,
            regex: {
                noEmoji: regex.emojis,
                noHTML: regex.html
            }
        }
    }
}

export default value; 