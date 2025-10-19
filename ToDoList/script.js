let input=document.getElementById("inp");
let btn=document.getElementById("btn");
let list=document.getElementById("list")

function addtodo(){
    let inpvalue=input.value;
    let li=document.createElement("li");
    // console.log(li);
    li.innerText=inpvalue;
    // console.log(li);
    list.appendChild(li);
    input.value="";
}


btn.addEventListener("click",addtodo);
