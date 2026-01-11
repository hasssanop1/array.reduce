let arr = [1,2,3,4,5]
let sum = arr.reduce(addNum)

function addNum(a,b){
  console.log(a)
  console.log(b)

  console.log()

  return a+b
  
  
}
console.log(sum)

// Array.reduce(function(total,currentValue,currentIndex,arr)) this is the syntax of array.reduce

// if you cant understand this is learn with chirag leeetcode series leetcode 2626(problem no)
