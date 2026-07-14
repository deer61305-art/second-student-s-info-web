let na=document.getElementById("name");
let sur=document.getElementById("surname");
let age=document.getElementById("age");
let raodenoba=document.querySelector(".p");



let info=document.querySelector(".info")

function add(){
   let card=document.createElement("div");
   card.classList.add("card");

   card.innerHTML=`<div class="p">name:${na.value}<br>
                   surname:${sur.value}<br>
                   age:${Number(age.value)}</div>

                   

                    <div class="DIV">
                   <button class="del">Delete</button> 
                   <button class="edit">Edit</button></div>
                   
                   `

    info.appendChild(card)
    infoP()
     save()
     button(card)
    let del=card.querySelector(".del");

   del.onclick=function(){
       card.remove()
       infoP()
       save()
    }

      let BtnEdit=card.querySelector(".edit");
   }

     


    let search=document.querySelector(".search")
    search.onclick=function(){
          let div1=document.querySelectorAll(".card");
   let inp=document.getElementById("ser")
   for(let i=0;i<div1.length;i++){
     if(div1[i].innerText.includes(inp.value)){
        div1[i].style.display="block"
     } else{
         div1[i].style.display="none"
     }
   }
}

 function infoP(){
   
  raodenoba.innerHTML=`მოსწავლეთა <br>
                       რაოდენობა:${info.children.length}`
                       raodenoba.style.color="white"
 }

         save1()
         document.querySelectorAll(".card").forEach(function(card){
            button(card)
         })
         infoP()



      function save(){
         localStorage.setItem("main",info.innerHTML);
         localStorage.setItem("p",raodenoba.innerHTML);
      }

      function save1(){
         let get1=localStorage.getItem("main");
         let get2=localStorage.getItem("p");
       if(get1){
         document.querySelector(".info").innerHTML=get1
       }

       if(get2){
         document.querySelector(".p").innerHTML=get2
       }
      }

      function main(card){
         card.innerHTML=`<div class="p">
                     <input type="text",
                      class="nameV" value="${na.value}" placeholder="change name.."><br>
                     <input type="text",
                      class="surV" value="${sur.value}" placeholder="change surname.."><br>
                     <input type="text",
                       class="ageV" value="${Number(age.value)}" placeholder="change age..">
                    </div>

                   

                    <div class="DIV">
                   <button class="saveit">Save</button>
                   <button class="edit">Edit</button></div>
                   
                   `

               let saveBtn=card.querySelector(".saveit");
               saveBtn.onclick=function(){
                   let editName=card.querySelector(".nameV");
                   let editSur=card.querySelector(".surV");
                   let editAge=card.querySelector(".ageV");

                  card.innerHTML=`<div class="p">name:${editName.value}<br>
                   surname:${editSur.value}<br>
                   age:${Number(editAge.value)}</div>

                   

                    <div class="DIV">
                   <button class="del">Delete</button>
                   <button class="edit">Edit</button></div>
                   
                   `
                   save();
                   let Ndel=card.querySelector(".del");

                   Ndel.onclick=function(){
                     card.remove()
                     infoP()
                     save()
                   }
                   let Nedit=card.querySelector(".edit");
                   Nedit.onclick=function(){
                       main(card)
                   }
                  }

      }
               function button(card){
                  let del=card.querySelector(".del");
                  del.onclick=function(){
                     card.remove()
                     infoP()
                     save()
                  }

                  let edit=card.querySelector(".edit");
                  edit.onclick=function(){
                     main(card)
                  }
               }

              
         
   
