import { faker, Faker } from "@faker-js/faker";
export class randomDataGenerator{

static getFirstName()
{

    return faker.person.firstName();

}
static getLastName() {
    return faker.person.lastName();
}

static getFullName() {
    return faker.person.fullName();
}

static getEmail() {
    return faker.internet.email();
}

static getTelephone() {
    return faker.phone.number();
}

static getRandomCountry() {
    return faker.location.country();
}

static getUserName() {
    return faker.internet.username();
}

static getPassword() {
    return faker.internet.password();
}

static getRandomState() {
    return faker.location.state();
}

static getRandomCity() {
    return faker.location.city();
}

static getRandomPin() {
    return faker.location.zipCode();
}
static getRandomAddress() {
    return faker.location.streetAddress();
}

static getRandomAlphaNumeric(length:number) {
    return faker.string.alphanumeric(length);
}

static getRandomNumeric(length:number) {
    return faker.string.numeric(length);
}
static getRandomPassword(length:number=10)
{
    return faker.internet.password({length})
}
static getRandomUuid()
{
    return faker.string.uuid();
}
}

