
let counts = [23,22,2,35,23,764,32,65,2,67]

 let updatecounts = counts.filter(function(even){

     if (even % 2  === 0) {
       return even
     } 

}) 


console.log(updatecounts)


const oddcount = counts.filter(function(odd){
    if(odd % 2 !== 0 ){
        return odd
    }
})

console.log(oddcount)