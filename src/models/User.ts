import mongoose, { Schema, Document } from 'mongoose';
import { IUser } from '../types/user.types';

export interface IUserDocument extends IUser, Document {}

const UserSchema = new Schema<IUserDocument>(
    {
      firstName: {
        type: String,
        required: [true, 'Le prénom est requis'],
        trim: true,
      },
      lastName: {
        type: String,
        required: [true, 'Le nom est requis'],
        trim: true,
      },
      birthDate: {
        type: Date,
        required: [true, 'La date de naissance est requise'],
      },
      city: {
        type: String,
        required: [true, 'La ville est requise'],
        trim: true,
      },
      country: {
        type: String,
        required: [true, 'Le pays est requis'],
        trim: true,
        uppercase: true,
        minlength: 2,
        maxlength: 2,
      },
      avatar: {
        type: String,
        required: [true, 'L\'avatar est requis'],
      },
      company: {
        type: String,
        required: [true, 'L\'entreprise est requise'],
        trim: true,
      },
      jobPosition: {
        type: String,
        required: [true, 'Le poste est requis'],
        trim: true,
      },
      mobile: {
        type: String,
        required: [true, 'Le numéro de mobile est requis'],
        trim: true,
      },
      username: {
        type: String,
        required: [true, 'Le nom d\'utilisateur est requis'],
        unique: true,
        trim: true,
        lowercase: true,
      },
      email: {
        type: String,
        required: [true, 'L\'email est requis'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Veuillez fournir une adresse email valide'],
      },
      password: {
        type: String,
        required: [true, 'Le mot de passe est requis'],
        minlength: 6,
      },
      role: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user',
        required: true,
      },
    },
    {
      timestamps: true,
    }
);

UserSchema.index({ email: 1 });
UserSchema.index({ username: 1 });

export const User = mongoose.model<IUserDocument>('User', UserSchema);