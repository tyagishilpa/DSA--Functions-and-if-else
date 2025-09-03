function secondLargest(arr){
    let Largest = -Infinity;
    let secLargest = -Infinity;
    for(let i=0;i<arr.length;i++){
        if(arr[i]>Largest){
            secLargest = Largest;
            Largest = arr[i];
        }
        else if(arr[i]>secLargest){
            secLargest = arr[i];
        }
    } 
    return secLargest;
}

let arr = [10,20,2,5,7,8,28,88,44];
let result = secondLargest(arr);
console.log(result);