import { faker } from '@faker-js/faker';
import { IUser } from '../types/user.types';

export const generateUser = (): IUser => {
  const sex = faker.person.sex() as 'male' | 'female';
  const firstName = faker.person.firstName(sex);
  const lastName = faker.person.lastName();

  return {
    firstName,
    lastName,
    birthDate: faker.date.birthdate({ min: 18, max: 65, mode: 'age' }),
    city: faker.location.city(),
    country: faker.location.countryCode('alpha-2'),
    avatar: faker.image.avatar(),
    company: faker.company.name(),
    jobPosition: faker.person.jobTitle(),
    mobile: faker.phone.number(),
    username: faker.internet.username({ firstName, lastName }).toLowerCase(),
    email: faker.internet.email({ firstName, lastName }).toLowerCase(),
    password: faker.internet.password({ length: faker.number.int({ min: 6, max: 10 }) }),
    role: faker.helpers.arrayElement(['admin', 'user'] as const),
  };
};

export const generateUsers = (count: number): IUser[] => {
  const users: IUser[] = [];
  for (let i = 0; i < count; i++) {
    users.push(generateUser());
  }
  return users;
};
