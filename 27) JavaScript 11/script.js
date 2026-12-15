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



// function savetodb(data, success, failure){
//     let internetSpeed = Math.floor(Math.random() * 10)+ 1;
//     if(internetSpeed>4){
//         success(data);
//     }else{
//         failure();  
//     }
// }


// savetodb("faltu data part 1", (data)=>{
//         console.log("Data saved successfully");
//         savetodb("faltu data part 2", (data)=>{
//             console.log("Data saved successfully")
//             savetodb("faltu data part 3", (data)=>{
//                 console.log("Data saved successfully")
//                 savetodb("faltu data part 1", (data)=>{
//                     console.log("Data saved successfully")
//                 }, ()=>{
//                     console.log("Data wasn't saved due to slow internet!");     
//             });
//             }, ()=>{
//                 console.log("Data wasn't saved due to slow internet!");   
//             });
//         },()=>{
//             console.log("Data wasn't saved due to slow internet!");   
//         });
//     }, ()=>{
//         console.log("Data wasn't saved due to slow internet!");   
// });




function savetodb(data){
    return new Promise((respose, reject)=>{
        let internetSpeed = Math.floor(Math.random() * 10)+ 1;
        if(internetSpeed>4){
            respose("Your data has been saved");
        }else{
            reject("Your data wasn't saved due to slow internet!");  
        }
    });
}

savetodb("krs krish 108")
.then((result)=>{
    console.log('data saved successfully');
    console.log('fulfiled:', result);
    
    //: Also a way of to create promise chaining
    // savetodb("ailveverse")
    // /.then(()=>{
    //     console.log('data 2 also got saved!');
    // })

    return savetodb("aliveverse");
})
.then((result)=>{
    console.log('data 2 also got saved!');
    console.log('fulfiled:', result);
})
.catch((error)=>{
    console.log('sorry, low internet speed!');
    console.error(error);
});
