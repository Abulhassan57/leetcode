/**
 * @param {number[]} nums
 * @return {number[]}
 */
var majorityElement = function(nums) {
    let map=new Map();
    let result=[];

    for(let num of nums){
        map.set(num,(map.get(num)||0)+1);
    }
    let limit= Math.floor(nums.length/3);

    for(let [num,count] of map){
     if (count > limit) {
            result.push(num);
        }
    }
    return result;
    
};