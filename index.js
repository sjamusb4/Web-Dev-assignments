//---------------------------------------------------------------------------------//

//IMP - need to look questions
// fib series and with recurssion
// nonrepeat value (only first occuarnce)
// compression string and compressWords of array
// calculateTotalSpentByCategory
//isPalindrome

//---------------------------------------------------------------------------------//
const countCharacters = (statement) => {
  let result = {};
  // for (let i = 0; i < statement.length; i++) {
  //   let char = statement.charAt(i);
  //   if (result[char]) {
  //     result[char]++;
  //   } else {
  //     result[char] = 1;
  //   }
  // }

  // for (const ch of statement) {
  //   if (result[ch]) {
  //     result[ch]++;
  //   } else {
  //     result[ch] = 1;
  //   }
  // }

  for (const ch of statement) {
    result[ch] = (result[ch] || 0) + 1;
  }
  return result;
};

//---------------------------------------------------------------------------------//

function countOccurrences(arr) {
  // Your code here
  let result = {};
  for (const num of arr) {
    result[num] = (result[num] || 0) + 1;
  }
  return result;
}

//---------------------------------------------------------------------------------//

function countVowels(str) {
  // Your code here
  const vowels = "AEIOUaeiou";
  let count = 0;
  for (const char of str) {
    if (vowels.includes(char)) count++;
  }
  return count;
}

//---------------------------------------------------------------------------------//

function fibonacci(n) {
  // Your code here

  if (n <= 1) return;
  let a = 0;
  let b = 1;
  let next;
  let result = [];

  for (let i = 1; i <= n; i++) {
    result.push(a);
    next = a + b;
    a = b;
    b = next;
  }
  return result;
}

// Recursive Fibonacci function
function fibonacciRecursive(n) {
  // Your code here
  if (n <= 1) return n;
  return fibonacciRecursive(n - 1) + fibonacciRecursive(n - 2);
}

//---------------------------------------------------------------------------------//

let revStr = "";
for (let i = str.length - 1; i >= 0; i--) {
  revStr += str.charAt(i);
}
return revStr;

//---------------------------------------------------------------------------------//

function isPerfectNumber(num) {
  // Your code here
  if (num <= 1) return false;
  let sum = 0;
  for (let i = 1; i <= num / 2; i++) {
    if (num % i == 0) {
      sum += i;
    }
  }
  return sum === num;
}

//---------------------------------------------------------------------------------//

function nonrepeat(str) {
  //   for (let char of str) {
  //     console.log(str.indexOf(char), str.lastIndexOf(char));

  //     if (str.indexOf(char) === str.lastIndexOf(char)) {
  //       return char;
  //     }
  //   }
  //   return null;

  // Your code here
  let arr = str.split("");
  let arr2 = [];
  for (const ch of arr) {
    let count = 0;
    for (const ch1 of arr) {
      if (ch === ch1) {
        count++;
      }
    }
    if (count == 1) {
      arr2.push(ch);
      break;
    }
  }
  if (arr2.length === 0) return null;
  return arr2.join("");
}

//---------------------------------------------------------------------------------//

function getPrimesUpTo100() {
  function isPrime(num) {
    let count = 0;
    for (let i = 1; i <= num; i++) {
      if (num % i == 0) count++;
    }
    return count == 2;
  }
  // Your code here
  let primeArray = [];
  for (let i = 1; i <= 100; i++) {
    if (isPrime(i)) primeArray.push(i);
  }
  return primeArray;
}

//---------------------------------------------------------------------------------//

function reverseInteger(num) {
  // Your code here
  revNum = 0;
  while (num !== 0) {
    revNum = (num % 10) + revNum * 10;
    num = Math.trunc(num / 10); // for remove fractional digits.
  }
  return revNum;
}

//---------------------------------------------------------------------------------//

function compression(str) {
  // Your code here
  let result = "";
  let count = 1;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i + 1]) {
      count++;
    } else {
      result += count > 1 ? str[i] + count : str[i];
      count = 1;
    }
  }
  return result;
}

//---------------------------------------------------------------------------------//

function getUniqueElements(arr) {
  // Your code here
  return arr.filter((ele, index) => arr.indexOf(ele) === index);
}

//---------------------------------------------------------------------------------//
function compressWords(arr) {
  // Your code here
  let result = [];
  let count = 1;

  for (let i = 0; i < arr.length; i++) {
    let ss = "";
    if (arr[i] === arr[i + 1]) {
      count++;
    } else {
      ss += count > 1 ? arr[i] + count : arr[i];
      result.push(ss);
      count = 1;
    }
  }
  return result;
}

//---------------------------------------------------------------------------------//

function calculateTotalSpentByCategory(transactions) {
  let result = [];
  let cat = {};
  transactions.forEach((ele) => {
    const { category, price } = ele;

    if (cat[category]) {
      cat[category] += price;
    } else {
      cat[category] = price;
    }
  });

  for (const key in cat) {
    result.push({ category: key, totalSpent: cat[key] });
  }

  return result;
}

//---------------------------------------------------------------------------------//

function findLargestElement(numbers) {
  let max = numbers[0];
  for (let i = 0; i < numbers.length; i++) {
    if (max < numbers[i]) {
      max = numbers[i];
    }
  }
  return max;
}

//---------------------------------------------------------------------------------//

function countVowels(str) {
  // Your code here
  const vowels = "AEIOUaeiou";
  let count = 0;
  for (const ch of str) {
    if (vowels.includes(ch)) count++;
  }
  return count;
}

//---------------------------------------------------------------------------------//

function isPalindrome(str) {
  let str1 = str.toLowerCase().split("");
  let str2 = str1
    .filter((ele) => (ele >= "a" && ele <= "z") || (ele >= "0" && ele <= "9"))
    .join("");
  let str3 = "";

  for (let i = str2.length - 1; i >= 0; i--) {
    str3 += str2[i];
  }
  return str2 == str3;
}

//---------------------------------------------------------------------------------//
