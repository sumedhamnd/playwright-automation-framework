module.exports = class Person
{
    firstName = 'Sumedha';
    lastname = 'munde';
    age= 37
    job = 'QA';

    get location() //property getter
    {
      return 'canada';
    }

    constructor(firstName,lastName)
    {
      this.firstName = firstName
      this.lastName = lastName
    }

    //methods

    fullName()
    {
      console.log(this.firstName + this.lastName)
    }

}

// let person = new Person('Dinesh', 'Mundhe');
// let person1 = new Person('Arjun', 'Mundhe');

// console.log(person.location);
// console.log(person.fullName());
// console.log(person1.fullName());

