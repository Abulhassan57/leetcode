/**
 * @param {number[]} nums
 * @return {number}
 */
var dominantIndex = function(nums) {
    let max=0;
    let index=0;

    for(let i=0; i<nums.length; i++){
        if(nums[i]>max){
            max=nums[i];
            index=i;
        }
    }
    for(let i=0; i<nums.length; i++){
        if(i !==index && max < 2* nums[i]){
            return -1;
        }
    }
    return index;
};