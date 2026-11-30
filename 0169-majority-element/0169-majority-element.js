/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    // let count = 0;
    // let i = 0;

    // for (let num of nums) {
    //     if (count === 0) {
    //         i = num;
    //     }

    //     if (num === i) {
    //         count++;
    //     } else {
    //         count--;
    //     }
    // }
    // return i;

    let me=null;
    let ct=0;
    
    for(let i=0; i<nums.length; i++){
        if(ct===0){
            me=nums[i]
        }
        if(me===nums[i]){
            ct++;
        }else{
            ct--;
        }
    }
    return me;
};
//Remember for exams/interviews: This algorithm is called Boyer-Moore Voting Algorithm.