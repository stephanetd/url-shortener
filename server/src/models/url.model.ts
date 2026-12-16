import { Schema, model } from 'mongoose';

export const urlSchema = new Schema(
    {
        originalUrl: {
            type:String,
            required: true,
            trim: true,
            maxLength: 2048,
            validate: {
                validator: (value: string): boolean => {
                    try {
                        const url = new URL(value);
                        return (
                            ['http:', 'https:'].includes(url.protocol) &&
                            !url.username &&
                            !url.password
                        )
                    } catch {
                        return false;
                    }
                },
                message: 'Invalid HTTP or HTTPS URL',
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
