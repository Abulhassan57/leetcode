/**
 * @param {string} s
 * @return {boolean}
 */
var validPalindrome = function(s) {
    let left=0;
    let right=s.length-1;

    while(left<right){
        if(s[left]!==s[right]){
            let first=s.slice(left+1,right+1);
            let second=s.slice(left,right);

            return first===first.split("").reverse().join("")||
                    second===second.split("").reverse().join("");
        }
        left++;
        right--;
    }
    return true;


};