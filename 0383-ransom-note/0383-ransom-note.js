/**
 * @param {string} ransomNote
 * @param {string} magazine
 * @return {boolean}
 */
var canConstruct = function(ransomNote, magazine) {
    let obj={};

    for(let char of magazine){
        if(obj[char]){
            obj[char]++
        }else{
            obj[char]=1;
        }
    }
        for(let char of ransomNote){
            if(!obj[char]){
                return false;
            }else{
                obj[char]--;
            }
        }
        return true;
};