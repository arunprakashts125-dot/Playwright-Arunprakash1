console.log("hello Playwright")

let userName="play";
let age1:number=3;
let age3:number=4.34;
let isloggedin =true;

let islog:string="http";

age1=8;
//age1=age1+age3;

userName=userName+age1;
userName=userName+isloggedin;
console.log(userName);

// let numberss: Array<number> = [1, 2, 4, 5, 6, 8];
// //let classmarks = new Array(5, 10, 20, 30, 40, 50, 60);

// console.log(classmarks);
// console.log(classmarks.indexOf(50));
// console.log(classmarks.length);
// console.log(numberss[3]);
// // classmarks.push(60);
// console.log(classmarks);
// // classmarks.unshift(5);
// console.log(classmarks);
// console.log(classmarks.slice(3));
// classmarks.pop();
// console.log(classmarks);



// let s=10;
// let c=20;

// s+c;
// s*c;
// s/c;
// s++;
// s%c;
// s**c;
// s-c;

// s=s+3;
// s+=3;
// s-+3;

// let z=5;
// console.log(z!=Number("s"));
// z>5;
// z<5;




// let numbers: Array<number> = [1, 2, 4, 5, 6, 8];

// let count = numbers.length;

// console.log(numbers);

// let addNumbers = () => {
//     let marks: Array<number> = [60, 79];
//     let count = marks.length;
//     let result = 0;
//     for (let i = 0; i < count; i++) {
//         result = result + result[i] / count;
//     }
// }

// let classmarks = new Array(5, 10, 20, 30, 40, 50, 60);
// let avg = 0;
// let sumofnumber = 0;

// for (let i = 0; i < classmarks.length; i++) {
//     sumofnumber = sumofnumber + classmarks[i];
// }

// console.log(sumofnumber / classmarks.length);



// const breads:string[]=["milkbread","naan","kulcha","pitaa","brownBread"];

// for(const bread of breads)
// {
//     if( bread.length <= 4 )
//     {
//         console.log(`${bread} this bread is small`);
//     }
//     else if(bread.length<=6)
//         console.log(`${bread} this bread is medium`);
//     else{
//         console.log(`${bread} this bread is long`);
//     }
// }

// const teacher =[
//     {names:"Maths",class:3},
//     {names:"science",class:2},
//     {names:"social",class:4}
// ]
// console.log(teacher.[0].names , teacher[0].class)
// console.log(teacher[1].names, teacher[1].class)

const teachers=[
    {name:'Arun', age:30},
    {name:'Prakash', age:28},
    {name:'Test', age:35}
]

console.log(teachers[1].name,teachers[1].age);
console.log(teachers[0].name,teachers[0].age);
console.log(teachers[2].name,teachers[2].age);


//arry of number
//which one is odd
//which is even
//which is prime

const nums:number[]=[1,2,3,46,6,8,9];
let even:number[]=[];
let odd:number[]=[];
let prime:number[]=[];

for(const num of nums )
{
    if(num%2===0)
    {
        console.log(`${num} this is even`);
        even.push(num);
    }
    else{
        console.log(`${num} this is odd`);
        odd.push(num)
    }
    
    

let isprime = true;
if (num <= 1) {
    isprime = false;
}
else {
    for (let i = 2; i < num; i++) {
        if (num % i === 0) {
            isprime = false;
            break;
        }
    }
}

if (isprime) {
    console.log(`${num} this is prime`);
    prime.push(num);
}

console.log(odd, even, prime)       

}