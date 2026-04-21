
const Person = require('./class')


// let person = {
//    name: 'Sumedha',
//    lastname : 'munde',
//    age: '37',
//    fullname: function()
//    {
//       console.log(this.name+this.lastname);
//    }

// }
// console.log(person.fullname());
// console.log(person.age);
// console.log(person['age']);
// person.name = 'Dinesh'
// console.log(person.name);
// person.gender = 'male'
// person.job = 'QA Manager'
// //delete person.gender;

// console.log(person);
// console.log('gender' in person);
// //print all the values in javascript object

// for(let key in person)
// {
//    console.log(person[key]);
// }

let person = new Person('Dinesh', 'Mundhe');
let person1 = new Person('Arjun', 'Mundhe');

console.log(person.fullName());
console.log(person1.fullName());


