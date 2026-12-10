/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
    // let maxxi=-Infinity;
    // let window=0;

    // for(let i=0; i<k; i++){
    //     window += nums[i];
    // }
    // //sum of 1st 4 variable stored in the window
     let sum = 0;
     
    for (let i = 0; i < k; i++) {
        sum += nums[i];
    }
    let maxSum = sum;

    for (let i = k; i < nums.length; i++) {

        sum = sum + nums[i] - nums[i - k];
        maxSum = Math.max(maxSum, sum);
    }
    return maxSum / k;
};