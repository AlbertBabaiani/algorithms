////////////////////////////////////////////
//  Sorting Algorithms
////////////////////////////////////////////

////////////////////
// Bubble Sort
// Best - n
// Base/Worst - n^2

// const arr = [10,20,30,40,50,70,60];

// for(let j = 0; j < arr.length; j++){

//     let i = 1;
//     let swapped = false
//     console.log(j)

//     while(i < arr.length - j){
//         if(arr[i - 1] > arr[i]){
//             [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
//                     swapped = true
//         }

//         i++
//     }

//     if(!swapped) break
// }

// console.log(arr)

////////////////////
// Selection Sort
// Best / Worst - n^2

// const arr = [23, 34, 62, 22, 11, 54, 75, 234, 9];

// for (let i = 0; i < arr.length; i++) {
//   let index = i;

//   for (let j = i + 1; j < arr.length; j++) {
//     if (arr[j] < arr[index]) {
//       index = j;
//     }
//   }

//   if (index !== i) {
//     [arr[i], arr[index]] = [arr[index], arr[i]];
//   }
// }

// console.log(arr);

////////////////////
// Insertion Sort
// Base - O(n)
// Average / Worst - O(n^2)

// const arr = [23, 34, 62, 22, 11, 54, 75, 234, 9];

// for (let i = 1; i < arr.length; i++) {
//   let index = i;

//   while (index > 0 && arr[index] < arr[index - 1]) {
//     [arr[index - 1], arr[index]] = [arr[index], arr[index - 1]];
//     index--;
//   }
// }

// console.log(arr);

////////////////////
////////////////////
// Merge Sort

function merge(left, right) {
  let result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

function mergeSort(arr) {
  if (arr.length === 1) return arr;

  const mid = Math.floor(arr.length / 2);

  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

console.log(mergeSort([3, 7, 8, 5, 4, 2, 6, 1]));
