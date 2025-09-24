
// // let username = "alice";
// // let userId = 12345;
// // let isadmin = false;
// // const url = 'https'

// // let age1  = 30;

// // username = username+age1;

// // console.log(username)
// // console.log(username, userId, isadmin, url, age1);


// let numbers:Array<number> = [10, 20, 30,40, 50, 60];
//  length = numbers.length;
// let sum = 0;
// let avg = 0;
// for(let i=0; i<numbers.length; i++){
//     console.log(numbers[i]);
    
//    sum = sum + numbers[i]; 

// }

// console.log("Sum of number:",sum);
// avg = sum / length;
// console.log("Avg of number:",avg);


// let s =10;
// let t =20;
// let r = 5 ;



// console.log()


// const breads : string[] = ['pita', 'lavash', 'baguette','naan'];

// for(const bread of breads){
//     if(bread.length <= 4){
//         console.log(`${bread} is a short bread`);
//     } else if(bread.length <=6 ){
//         console.log(`${bread} is a medium bread`);
//     } else {
//         console.log(`${bread} is a long bread`);
//     }
// }


// const credentials = [{usernames: 'alice', password: 'alice123'},
//     {usernames: 'bob', password: 'bob123'},
//     {usernames: 'charlie', password: 'charlie123'}];

//     console.log(credentials[0].usernames);


    // const Teachers =[{name: 'John', class: 10},
    //                 {name: 'Jane', class: 9},
    //                 {name: 'Jim', class: 8}];

    // console.log(Teachers[0].name, Teachers[0].class);
    // console.log(Teachers[2].name, Teachers[2].class);
    




//     const  nums : number[] = [10, 23, 31,9 ,46,11, 25, 60];
//      let even : number[] = [];
//      let odd : number[] = [];
//      let prime :number[] =[];

// for (const num of nums) {

//     if(num%2 === 0){
// console.log(`${num} is even number`);
//         even.push(num);
//     }
//     else {
//         console.log(`${num} is odd  number`);
//         odd.push(num);
//     }



// let isPrime = true;
// if( num <=1){
//     isPrime = false;
// }

// else{
//     for(let i=2; i<= num; i++){

//         if(num % i === 0){
//             isPrime = false;
//             break;
//         }
// }

// }

// if(isPrime){
//     console.log(`${num} is prime number`);
//     prime.push(num);
// }

// console.log("Even numbers:", even);
// console.log("Odd numbers:", odd);
// console.log("Prime numbers:", prime);
// }

// let i:number = 1;
// while(i<10){

// console.log(` number is : ${i}`);
// i++;

// }

//Exercise 1

function calculator(a:number ,b:number,Operator:string):number |string{
    switch(Operator){
        case "add":
            return a+b;
        case "subtract":
            return a-b;
        case "multiply":
            return a*b;
        case "divide":
            return a/b;
         case "modulus":
            return a%b;
        default:
            return "Invalid Operator";   

    }
};

console.log(calculator(10,5,"add"));
console.log(calculator(10,5,"subtract"));
console.log(calculator(10,5,"multiply"));
console.log(calculator(10,5,"divide"));
console.log(calculator(10,5,"modulus"));
console.log(calculator(10,5,"moduluss"));
console.log(calculator(20,3,"2313"));



// //Exercise 2
// const fruits :string[] = ['apple','banana','mango']

// console.log(fruits[1]);

// //Exercise 3
// const products: any[] = [
//   { id: 1, name: "Laptop", price: 55000 },
//   { id: 2, name: "Mobile", price: 20000 },
//   { id: 3, name: "Headphones", price: 3000 }
// ];


// function printNames(items) {
// for(let product of items){
//     console.log(`Product Name: ${product.name}, Price: ${product.price}`);
// }

// }

// printNames(products);
// //Exercise 4
// function getAverage(numbers: number[]): number {
//   let sum = 0;
//   for (let n of numbers) {
//     sum = sum + n;
//   }
//   return sum / numbers.length;
// }

// console.log(getAverage([10, 20, 30, 40, 50]));

// //Exercise 5

// const credentials = [{usernames: 'Jim', password: 'pass123'},
//     {usernames: 'Tony', password: 'Pass342'},
//     {usernames: 'charlie', password: 'charlie123'}];

//     function testlogin(users){
//         for(const user of users){
//             console.log(`Username : ${user.usernames}`)
//         }
//     }

//     testlogin(credentials);


const add = ((a: number, b: number): number => a + b)(10,20);
console.log(add);


const today:Date = new Date();
 const dates = {

    Day: today.getDay(),
    month : today.getMonth(),
    year : today.getFullYear(),

    englishdate : function() : string{
        return `${this.Day}/${this.month}/${this.year}`
    }
   
 }

  console.log(dates.englishdate())


  const date1 = {
    name: "test",
    extension : "@gmail",
    randomDate: Date.now(),
    day:today.getDay(),
    month:today.getMonth(),
    year:today.getFullYear(),
    englishDate: function () : string {
        return `${this.day}`
    },
    email: function () : string {
        return `${this.name}${this.randomDate}${this.extension} `
    }
 
}