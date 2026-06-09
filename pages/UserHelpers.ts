import { faker } from "@faker-js/faker/locale/pt_BR";

export type User = {
  username: string;
  password: string;
};
export type Account = {
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  ssn: string;
} & User;

export function generateUniqueAccount(): Account {
  const timestamp = Date.now();
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    zipCode: faker.location.zipCode(),
    phoneNumber: faker.phone.number(),
    ssn: faker.number.int({ min: 100000000, max: 999999999 }).toString(),
    password: faker.internet.password(),
    username: `${faker.internet.username()}_${timestamp}`,
  };
}
