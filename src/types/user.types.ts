export interface IUser {
  firstName: string;
  lastName: string;
  birthDate: Date;
  city: string;
  country: string;
  avatar: string;
  company: string;
  jobPosition: string;
  mobile: string;
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}

export interface IUserResponse extends Omit<IUser, 'password'> {
  _id?: string;
}

export interface IAuthPayload {
  email: string;
  role: string;
}

export interface IAuthResponse {
  accessToken: string;
}

export interface IBatchImportResult {
  totalRecords: number;
  importedRecords: number;
  failedRecords: number;
}
