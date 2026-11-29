/**
 * @param {string} s
 * @return {number}
 */
var countBinarySubstrings = function(s) {
    let count=0;
    let prev=0;
    let curr=1;

    for(let i=1; i<s.length; i++){
        if(s[i]===s[i-1]){
            curr++;
        }
        else{
            count += Math.min(prev,curr)

            prev=curr
            curr=1;
        }
    }
    count += Math.min(prev,curr)
    return count;
};