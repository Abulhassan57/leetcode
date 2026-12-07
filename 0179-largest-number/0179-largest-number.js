/**
 * @param {number[]} nums
 * @return {string}
 */
var largestNumber = function(nums) {
    nums.sort((a,b)=>{

    let first = String(a) + String(b);
    let second = String(b) + String(a);

    if(first>second){
        return -1;
    }else{
        return 1;
    }

    });

    if(nums[0]===0){
        return "0";
    }
    return nums.join("")
};
//custom comparator sorting which means,normal sorting compares numbers,but 
//custome sorting compares a+b against b+a; which one bigger would come first;