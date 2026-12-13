/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findErrorNums = function(nums) {
    let map=new Map();
    let duplicate=0;
    let missing=0;

    for(let num of nums){
        map.set(num,(map.get(num)||0)+1)
    }
    for(let i=1; i<=nums.length; i++){
        if(map.has(i)){
            if(map.get(i)===2){
                duplicate=i;
            }
        }else{
            missing=i;
        }
    }
    return [duplicate,missing]
};