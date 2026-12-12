/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var maxVowels = function(s, k) {
    let n = s.length;

    //for upto k
    let count=0;

    for(let i=0; i<k; i++){
        //i'll check that how many vowels are coming
        if("aeiou".includes(s[i])){
            count++
        }
    }
    let maxCount=count;

    for(let i=k; i<n; i++){
        //excluding the 1st char of the window
         if("aeiou".includes(s[i-k])){
            count--
        }
         if("aeiou".includes(s[i])){
            count++
        }
        maxCount= Math.max(maxCount,count)
    }
    return maxCount;
};