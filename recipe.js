btn=document.querySelector("#enter");
mode=document.querySelector("#mode");
arr1=document.querySelector("#barrow1");
arr2=document.querySelector("#barrow2");
dish=document.querySelector("#dishnm");
body=document.querySelector("body");
txt=document.querySelector("#txt");
dishcategory=document.querySelector("#dishcategory");

let r=0

btn.addEventListener("click",(evt)=>{
    x1=document.querySelector("#dishes").value;
    im=document.querySelector("#img");
    tx=document.querySelector("#txt");
    tx.style.fontSize="20px";
    for(let i=0;i<l.length;i++){
       if(l[i][0]===x1){
        //tx.textContent="INGREDIENTS LIST:\n"+""• "";
        tx.textContent=l[i][1];
        im.src=l[i][2];
        im.play();
        dish.innerHTML=l[i][0].toUpperCase()+"&#128523";
        r=i
        }
    }
})

arr1.addEventListener("click",(evt)=>{  
    if(r>0){
        r--;
        tx.textContent=l[r][1];
        im.src=l[r][2]; 
        im.play();
        dish.innerHTML=l[r][0].toUpperCase()+"&#128523";
        }})

arr2.addEventListener("click",(evt)=>{
    if(r<l.length-1){
        r++;
        tx.textContent=l[r][1];
        im.src=l[r][2];
        im.play();
        dish.innerHTML=(l[r][0].toUpperCase()+"&#128523"); 
        }
    })

    flag=0;

mode.addEventListener("click",(e)=>{
    if(flag==0){
        body.style.backgroundImage="url('bgdark.png')";
        txt.style.backgroundColor="black";
        body.style.color="white";
        mode.style.backgroundImage="url('moonblack.png')";
        flag=1;
    }

    else{
        body.style.backgroundImage="url('recipe bg.png')";
        txt.style.backgroundColor="white";
        body.style.color="black";
        mode.style.backgroundImage="url('moonwhite.png')";
        flag=0;
    }
})

mode.addEventListener("mouseenter",(e)=>{
    if(flag==0){
        mode.style.backgroundImage="url('moonwhite.png')";
    }

    else{
        mode.style.backgroundImage="url('moonblack.png')";
    }
})

mode.addEventListener("mouseleave",(e)=>{
    if(flag==0){
        mode.style.backgroundImage="url('moonblack.png')";
    }

    else{
        mode.style.backgroundImage="url('moonwhite.png')";
    }
})

dishcategory.addEventListener("change",(e)=>{
    dishcategory1=document.querySelector("#dishcategory").value;
    dishesSelect=document.querySelector("#dishes");
    dishesSelect.innerHTML="";
    for(i=0;i<x.length;i++){
    if(x[i][0]==dishcategory1){
        items=x[i][1];
        items.forEach(itemname => {
            option1=document.createElement("option");
            option1.value=itemname;
            option1.textContent=itemname;
            dishesSelect.appendChild(option1);
        });
        }
    }
})