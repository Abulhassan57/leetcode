/**
 * @param {string} s
 * @return {number}
 */
var longestPalindrome = function(s) {
    let map=new Map();
    let count=0;
    let odd=false;

    //count frequency
    for(let char of s){
        map.set(char,(map.get(char) || 0)+1)
    }
    //calculate palindrome length
    for(let [char,freq] of map){
        if(freq %2 ===0){
            count+=freq;
        }else{
            count+=freq-1
            odd=true;
        }
    }
    if(odd){
        count++;
    }
    return count;
};