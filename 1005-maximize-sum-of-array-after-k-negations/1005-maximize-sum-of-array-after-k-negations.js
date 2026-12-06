/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var largestSumAfterKNegations = function(nums, k) {
    nums.sort((a,b)=> a-b);

    for(let i=0; i<nums.length; i++){
        if(nums[i]<0 && k>0){
            nums[i]=-nums[i];
            k--;
        }
    }
    nums.sort((a,b)=> a-b)

    if(k%2===1){
        nums[0]=-nums[0]
    }
    let sum=0;

    for(let i=0; i<nums.length; i++){
        sum += nums[i];
    }
    return sum;
};