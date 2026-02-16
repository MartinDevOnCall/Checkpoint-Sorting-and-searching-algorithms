function insertionSort(arr) {
    // start from second element since first one is  sorted
    for (let i = 1; i < arr.length; i++) {
        let currentElement = arr[i];
        let j = i - 1;
        
        // shift elements right until we find the correct 
        while (j >= 0 && arr[j] > currentElement) {
            arr[j + 1] = arr[j];
            j--;
        }
        
        arr[j + 1] = currentElement;
    }
    
    return arr;
}

// test 
let numbers = [64, 34, 25, 12, 22, 11, 90];
console.log("Before:", numbers);

insertionSort(numbers);
console.log("After:", numbers);
```

**Output:**
```
Before: [64, 34, 25, 12, 22, 11, 90]
After: [11, 12, 22, 25, 34, 64, 90]