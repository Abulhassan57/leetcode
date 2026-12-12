/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
var divisorSubstrings = function(num, k) {
    let str=num.toString();
    let window="";
    let count=0;

    for(let i=0; i<=str.length-k; i++){

       window = str.substring(i,i+k)

        if(num % window === 0 && window != 0) count++;
    }
    return count;
};