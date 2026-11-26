// function iterate(array){
//     for (const number of array){
//         if(number%3===0 && number%5===0){
//             console.log(number,"FizzBuzz");
//         }else if(number%3===0 ){
//             console.log(number,"Fizz");

//         }else if(number%5===0){
//             console.log(number,"buzz")
//         }else{
//             console.log(number)
//         }
//     }

// }
// iterate([1,2,3,4,5,4,6,7,8,9,34,2,3,2])    


// function checkPrime(list){
//     for (const number in list){
       
//     for(let i=2; i<number; i++){
//             if(number%i===0){
//                 console.log(number,"is prime")
//         }    
//             else{
//                 console.log("Not a prime number")
//         }

//     }
// }}
// checkPrime([3,10])


// function isPrime(number){
// for(let i=2; i<number;i++){
//     if(number%i===0){
//         console.log(number,"is not a prime")
//         return;
//     }else{
//         console.log(number,"is a prime")
//         return;
//     }
// }
// }
// isPrime(3)
// isPrime(10)


// function isPrime(list){
// for(const number of list){
// for(let i=2; i<number;i++){
//     if(number%i===0){
//         console.log(number,"is not a prime")
//         break;
//     }else{
//         console.log(number,"is a prime")
//         break;
//     }
// }
// }
// }
// isPrime([3,10,34,5,6,23,1,5,6,8])


// function leapYear(number){
//     if((number%4===0 && number%100!==0) || (number%400===0) ){
//         console.log(number,"leap year")
//     }else{
//         console.log(number,"not a leap year")
//     }
// }
// leapYear(2002);


// function vowConsonant(letter){
//     if(letter==="a"|| 
//         letter==="e" ||
//         letter=== "i" || 
//         letter==="o" ||
//         letter=== "u"){
//         console.log(letter,"is a vowel")
//     }else{
//         console.log(letter,"is a consonant")
//     }
// }
// vowConsonant("a");
// vowConsonant("d");



// const array1=[1,2,3,4,5,6,7]
// const array2=[6,7,8,9,0]
// let result=[]
// for(let i=0; i<array1.length;i++){
//     result.push(array1[i]*array2[i])

// }
// console.log(result)


// function wordCount(letter,word){
//     let count=0;
//     for (let char of word){
//         if (char===letter){
//             count++
//     }
 
// }
//    console.log(count)
// }
// wordCount("a","papauotei")


// function isPrime(number){
//     for(let i=2; i<number; i++){
//         if(number%i!==0){
//             console.log(number,"is prime")
//             break
//         }else{
//             console.log(number,"is not prime")
//             break;
//         }
//     }
// }
// isPrime(7)


// function factorial(number){
//     let factorial=1
//     for(let i=1; i<=number; i++){
//         factorial*=i;
//     }
//     console.log(factorial)
// }
// factorial(5)

// function wordFrequency(word,sentence){
//     let count=0;
//     for(let phrase of sentence.split(" ")){
//         if(phrase===word){
//             count++;
//         }
//     }
//     console.log(word,count)
// }
// wordFrequency("this","this is a this dog that is this")


// function noRepeat(array){
//     let setOne= new Set()
//     for(const number of array){
//         setOne.add(number)
//     }
//     console.log([...setOne])
// }
// noRepeat([1,2,3,4,2,3,5,6,2,3,1])


// function threeStrings(String1,String2,String3,separator){
//     separator="#"
//     let resultString=String1+separator+String2+ separator+String3
    
//     console.log(resultString)
// }
// threeStrings("When I grow"," up I want to pursue", " Software Engineering")

// function addition(a,b){
//     let result= `${a} +  ${b}  = ${a+b}`
//     return(result)
// }
// console.log(addition(1,2))

// function getGasolineAmount(kilometers,aveConsumption){

// }

// function sortNumbers(array){
//     for (let i=0; i<array.length; i++){
//         if(i>i+1){
//             console.log(i)
//         }else{
//             console.log(i+1)
//         }
//     }
// sortNumbers([1,3,4,6,9,8,90])
// }

// function sorting(array){
//     if(a>b? a:b){
//         console.log(a)
//     }else{
//         console.log(b)
//     }
// }
// sorting([2,4,7,3,9])


// function sortDescending(array){
//     return array.sort((a,b)=> a-b)
    
// }
// console.log(sortDescending([2,5,7,9,3]))


// function arrangement(list){
//     return list.sort((a,b)=>a-b)
// }
// console.log(arrangement([3,4,5,87,3,2]))

// const numbers=[1,5,4,3]
// const result=numbers.map((n)=>n*2)
// console.log(result)

// function multiplyByTwo(array){
//     return numbers.map((n)=>n*2)
// }

function findMissing(arr){
    let expected=0;
    let sum=0;
    for (const num of arr){
        sum+=num;
    }
    for(let i=1;i<arr.length+1; i++){
        expected+=i;
    }
return expected-sum;
}
console.log(findMissing([1,2,4,5]));


