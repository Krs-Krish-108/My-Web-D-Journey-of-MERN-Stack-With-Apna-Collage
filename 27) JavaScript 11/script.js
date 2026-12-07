// function one(){
//     return 1;
// }

// function two(){
//     return one() + one();
// }

// function three(){
//     let ans = two() + one();
//     console.log(ans);   
// }

// three();


//: Callback hell example

// let naam = document.querySelector('h1');

// function colorChange(color, delay, nextColorChange){
//     setTimeout(()=>{
//         naam.style.color=`${color}`;
//         if(nextColorChange){
//             nextColorChange();
//         }
//     }, delay);
    
// }

// colorChange("red", 2000, ()=>{
//     colorChange("green", 2000, ()=>{
//         colorChange("blue", 2000, ()=>{
//             colorChange("purple", 2000, ()=>{
//                 colorChange("orange", 2000, ()=>{
//                     colorChange("yellow", 2000, ()=>{
//                         colorChange("pink", 2000, ()=>{
//                             colorChange("gray", 2000,)
//                             })
//                         })
//                     }) 
//                 })
//             })
//         })
//     }
// );     



