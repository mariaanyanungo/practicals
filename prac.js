// function reverse(str){
    
//     return str.split("").reverse().join();
// }
// console.log(reverse("hgjafhl rjidgvh j"))


// function removeDuplicates(arr) {
//   let uniqueSet = new Set(arr);
//   return [...uniqueSet];
// }

// console.log(removeDuplicates([1, 2, 3, 2, 4, 1, 5]));


// function uniqueChars(word){
//   let count={};
//   for (let i in word){
//     count[i]=(count[i])??0+1;
//   }

//   for (let char of str) {
//     if (count[char] === 1) {
//       return char;
//     }
//   }
//   return count;

// }
// console.log(count);


// function isAnagram(str1,str2){
//   let list1=[];
//   let list2=[];
//   str1=str1.replace(" ","")
//   str2=str2.replace(" ","");
//   if (str1.length!=str2.length){
//     return false
//   }
//   list1=str1.toLowerCase().split("").sort();
//   list2=str2.toLowerCase().split("").sort();
//   if(list1.join() === list2.join()){
//     return true;
//   }
// }
// console.log(isAnagram("listen","Sil ent"));

function duplicates(arr){
  let arrayNumbers=new Set();
  let arrayDuplicates=new Set();
  for (let number of arr){
    if(arrayNumbers.has(number)){
      arrayDuplicates.add(number)
    }else{
      arrayNumbers.add(number);
    }
    }
    return arrayDuplicates;
  } 
  


console.log(duplicates([1,2,1,2,3,4,5,1,1]))