let form = document.querySelector('form');
let input = document.querySelector('input');
let items = document.querySelector('.items');

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    // console.log(e);
    let div = document.createElement("div");
    div.style.display="flex";
    let item = document.createElement("li");
    item.textContent=input.value;

    let del = document.createElement("button");
    del.style.margin="0px 5px";
    del.textContent= "Delete";

    div.append(item,del);    
    items.append(div);
     
    del.addEventListener("click", ()=>{
        div.remove();    
    });

    input.value="";
});

