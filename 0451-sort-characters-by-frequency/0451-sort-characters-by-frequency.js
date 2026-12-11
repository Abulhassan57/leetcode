/**
 * @param {string} s
 * @return {string}
 */
var frequencySort = function(s) {
    // s.sort((a,b)=>b-a);
//create map
    let map=new Map();
//count frequency
    for(let char of s){
        map.set(char,(map.get(char) || 0)+1)
    }
//convert map to arr
    let arr=[...map]
  //sort the arr by frequency
  arr.sort((a,b)=>b[1]-a[1])  

//create final string
    let result="";
    for(let [char,count]of arr){
        for(let i=0; i<count; i++){
            result+=char;
        }
}
    return result;
};