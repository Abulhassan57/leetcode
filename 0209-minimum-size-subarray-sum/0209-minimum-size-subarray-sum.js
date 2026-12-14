/**
3
209
2269
 * @param {number} target
 * @param {number[]} nums
 * @return {number}
 */
var minSubArrayLen = function(target, nums) {
    // have a i pointer
    let i=0; 
    let sum=0;
    let minlength=Infinity;

    for(let j=0; j<nums.length; j++){
        //calculate the sum   
    sum+=nums[j]

    //have a look for checking that by shrinking the current window r u still
    //satisfying the condition or not..if yes,then keep going to the minlength
    //if not then come out of the loop & start the j pointer
    while(sum>=target){
        minlength= Math.min(minlength, j - i + 1);
        sum-=nums[i]
        i++
    }
    }
    return minlength==Infinity?0:minlength
};