// class Students
// {
//     name: string;
//     age : number;

//     constructor(name:string,age:number){
//         this.name = name;
//         this.age=age;

//     }
//     introduce()
//     {
//         console.log(`hi ${this.name},${this.age}`)
//     }

//     static print()
//     {
//         console.log('test ')
//     }
// }

// const stu = new Students("jon",32);

// stu.introduce();
// console.log(stu.age);
// print();




class Bankaccount
{
   public owner: string;
  public  balance : number;
   protected accounttype : string;
   
    constructor(owner:string,balance:number,accounttype:string ){
        this.owner = owner;
        this.balance=balance;
        this.accounttype = accounttype;
       

    }
    deposit(amount : number)
    {
      this.balance = this.balance + amount
        console.log(`Balance: ${this.balance} and Deposited amount : ${amount}`)
    }

     showbankbalance()
    {
        console.log(this.balance)
    }
}




class savingsaccount extends Bankaccount{

    showaccounttype(){
        console.log(`account type : ${this.accounttype}`)
    }
}

const Bnkact = new Bankaccount("jon",1000,"savings");
const acttype = new savingsaccount("jon",1000,"savings");
Bnkact.deposit(2000)
Bnkact.balance;


class Animal{

    constructor(public name:string){ }

    speak(){

        console.log(`${this.name} meow`)
    }

    } 
   
class cat extends Animal{

    speak(){

        console.log(`${this.name} meow`)
    }
}

const catsound = new Animal("any Animal")
catsound.speak();
const catobj = new cat("Tom")
catobj.speak();