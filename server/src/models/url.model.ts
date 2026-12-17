import { Schema, model } from 'mongoose';
import { isValidUrl, MAX_URL_LENGTH } from '../utils/validateUrl.js';

export const urlSchema = new Schema(
    {
        originalUrl: {
            type:String,
            required: true,
            trim: true,
            maxLength: MAX_URL_LENGTH,
            validate: {
                validator: isValidUrl,
                message: 'Invalid URL format. Please provide a valid HTTP or HTTPS URL.',
            }
        },
        shortCode: {
            type: String,
            required: true,
            match: /^[A-Za-z0-9]{6}$/,
        },
        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
    {
        collection: 'urls',
        versionKey: false,
    }
);

urlSchema.index(
    { shortCode: 1 }, 
    { unique: true }
);

export const Url = model('Url', urlSchema);
