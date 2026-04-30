
//Use of Map

// const nums = [1,2,3,4,5]
// const doubled = nums.map(n=>(n*2));
// console.log(nums);
// console.log(doubled);


//upperCase

// const emps = ['sumedha', 'dinesh', 'arjun']
// const upperCase = emps.map(emp => emp.toUpperCase() )
// console.log(emps)
// console.log(upperCase)

//squared

// const nums = [1,2,3,4,5]
// const doubled = nums.map(n=>(n*n));
// console.log(nums);
// console.log(doubled);

//String operations:


// const emps = ['sumedha', 'dinesh', 'arjun']
// const upperCase = emps.map(emp => emp.toUpperCase() )
// console.log(emps)
// console.log(upperCase)
// const lowerCase = emps.map(emp => emp.toLowerCase() )
// console.log(lowerCase)
// const length = emps.map(n => n.length)
// console.log(length)
// const construct = emps.map(n =>n.constructor)
// console.log(construct)

//extract propert from object

// const users = [{name: 'Sumedha', age: 37},{name: 'Dinesh', age: 37}]
// const names = users.map(user => user.name)
// const ages = users.map(user => user.age)
// //console.log(user[0].name);
// console.log(names)
// console.log(ages)

// add property to objects

// const users = [{name: 'sumedha', sal: 500000}, {name: 'Dinesh', sal: 600000}]
// const updated = users.map(user => ({...user, bonus: user.sal * 0.50}))
// console.log(updated)

//Convert types:

// const strNums = ['1', '2', '3', '4'];
// const Num = strNums.map(n => Number(n))
// console.log(Num)


//

// const products = [
//                     { name: 'Laptop', price: 1000 },
//                     { name: 'Phone', price: 500 },
//                     { name: 'Tablet', price: 750 }
//                   ];
// const device = products.map(n => n.name)
// console.log(device)
// const taxOnPrice = products.map(n => ((n.price*0.1) + n.price))
// console.log(taxOnPrice)


// Filter

// const numbers = [1,2,3,4,5,6,7,8,8,9,10]
// const even = numbers.filter(n =>n%2 === 0)
// console.log(even)


// extract expensive products

// const products = [
//                     { name: 'Laptop', price: 1000 },
//                     { name: 'Phone', price: 500 },
//                     { name: 'Tablet', price: 750 }
//                   ];

// const expensiveOnes = products.filter(n => n.price>600)
// console.log(expensiveOnes)

// Task 1: Filter numbers greater than 20
// Task 2: Filter numbers that are even
// Task 3: Filter numbers less than 40 AND greater than 15

// const nums = [10, 25, 30, 45, 50, 15];

// const GreaterThanTwenty = nums.filter( n => n>20)
// console.log(GreaterThanTwenty)

// const even = nums.filter( n => n%2 === 0)
// console.log(even)

// const bet15and40 = nums.filter( n => n>15 && n<40)
// console.log(bet15and40)



//reduce — combine entire array into one single value
//Most common use — sum of all numbers:


// Task 1: Find total sum of all prices using reduce
// Task 2: Find total sum of all prices with 10% tax added

// const products = [
//   { name: 'Laptop', price: 1000 },
//   { name: 'Phone', price: 500 },
//   { name: 'Tablet', price: 750 }
// ];

// const sum = products.reduce((total, n) => total + n.price, 0)
// console.log(sum)

// const withTax = products.reduce((total, n) => total + (n.price + 0.10 * n.price), 0)
// console.log(withTax)




//map returns a new array. forEach returns nothing — just loops.
//map — returns new array
// const nums = [1, 2, 3, 4, 5];
// const doubled = nums.map(n => n * 2)
// console.log(doubled)
// //forEach — no return, just executes
// nums.forEach(n => console.log(n))


//String reversal

// const str = "sumedha";
// const reversed = str.split("").reverse().join("");
// console.log(reversed);
// const reversedBack = str.split().reverse().join();
// console.log(reversedBack)


//palindrome

// const str = 'tennet'

// const reversed = str.split('').reverse().join('')
// if (str == reversed)
// {
//   console.log('Tennet is palindrome')
// }
// else
// {
//     console.log('Tennet is not a palindrome')

// }

//


// function isPalindrome(str)
// {
//   const cleaned = str.toLowerCase().replace(/\s/g, '')

// const reversed = cleaned.split('').reverse().join('')
// return cleaned === reversed

// }

// console.log(isPalindrome('Race car'))
// console.log(isPalindrome('Tennet'))
// console.log(isPalindrome('Sumedha'))

//anagrams

// Two words are anagrams if they have same characters in different order.
// "listen" and "silent" — same letters, different order.


// function anagram(str1, str2)
// {
//   const cleaned1 = str1.toLowerCase().replace(/\s/g, '').split('').sort().join('')
//   const cleaned2 = str2.toLowerCase().replace(/\s/g, '').split('').sort().join('')

//   return cleaned1 === cleaned2

// }

// console.log(anagram('silent', 'listen'))
// console.log(anagram('Sumedha', 'Dinesh'))


//Count character occurrences.

// const str = 'javascript'
// const count = {}

// for(let char of str)
// {
//   if(count[char])
//   {
//     count[char]=count[char]+1
//   }
//   else
//   {
//     count[char]=1
//   }
// }

// console.log(count)



//callback


// function calculate(a, b, callback) {
//   const result = a + b;
//   callback(result);
// }

// function displayResult(value) {
//   console.log('Result is: ' + value);
// }

// calculate(10, 20, displayResult);



// function calculate(a,b,callbackFunction)
// {
// const result = a+b
// callbackFunction(result)
// }

// function displayResult(value)
// {

//   console.log('the result is ' + value)
// }

// calculate(10, 20, displayResult)

// print ***** Pyramid

// const rows = 5
// for (let i=1; i<=rows; i++)
// {
//   const spaces = ' '.repeat(rows-i)
//   const nums = (i+' ').repeat(i);
//   console.log(spaces + nums);
// }
// for (let i=1; i<=rows; i++)
// {
//   const spaces = ' '.repeat(rows-i)
//   const nums = ('*'+ ' ').repeat(i);
//   console.log(spaces + nums);
// }

//Extract names

// const fullName = 'Sumedha Dinesh Mundhe'
// const parts = fullName.split(' ')

// const first = parts[0]
// const middle = parts[1]
// const last = parts[2]

// console.log('firstName is : ' + first)
// console.log('middleName is : ' + middle)
// console.log('lastName is : ' + last)

// const reversedMiddleName = middle.split('').reverse().join('')
// console.log(reversedMiddleName)

// const UpperCase = middle.toUpperCase()
// console.log(UpperCase)

// console.log(middle.length)

// function isPalindrome(middle)
// {
//   const middleName = middle.split('').reverse().join('')
//   return middle === middleName
// }
// console.log(isPalindrome(middle))




// print  


//      1
//     2 2
//    3 3 3
//   4 4 4 4
//  5 5 5 5 5
//     *
//    * *
//   * * *
//  * * * *
// * * * * *


// const rows = 5
// for(let i=1; i<=rows; i++)
// {
//   const spaces = ' '.repeat(rows-i)
//   const nums = (' ' + i).repeat(i)
//   console.log(spaces + nums)
// }

// for(let i=1; i<=rows; i++)
// {
//   const spaces = ' '.repeat(rows-i)
//   const nums = ('*' + ' ').repeat(i)
//   console.log(spaces + nums)
// }




//Longest word in the string

// const sentence = 'I love JavaScript and Playwright automation';

// const words = sentence.split(' ')
// console.log(words)

// const longest = words.reduce((longest, word) => word.length > longest.length ? word: longest, '')
// console.log(longest)


















































