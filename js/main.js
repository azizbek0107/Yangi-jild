const shopmin=document.querySelector("#shopmin")
const shoppilus=document.querySelector("#shoppilus")
const nambr=document.querySelector(".nambr")
const shop_span=document.querySelector(".shop_span")
const shopphoto1=document.getElementById("shopphoto1")
const shopphoto2=document.getElementById("shopphoto2")
const shopphoto3=document.getElementById("shopphoto3")
const shopphoto4=document.getElementById("shopphoto4")
const shopphoto5=document.getElementById("shopphoto5")
const font_img=document.querySelector("#font_img")

let newnambr=0
nambr.textContent=newnambr
shopmin.addEventListener("click",()=>{
    if (newnambr>0) {
        newnambr--;
    }
    nambr.textContent=newnambr
})
shoppilus.addEventListener("click",()=>{
   newnambr++
    nambr.textContent=newnambr
})

shopphoto1.addEventListener("click",()=>{
    font_img.setAttribute("src","/img/shop1.png")
})
shopphoto2.addEventListener("click",()=>{
    font_img.setAttribute("src","/img/shop2.png")
})
shopphoto3.addEventListener("click",()=>{
    font_img.setAttribute("src","/img/shop3.png")
})
shopphoto4.addEventListener("click",()=>{
    font_img.setAttribute("src","/img/shop5.png")
})
shopphoto5.addEventListener("click",()=>{
    font_img.setAttribute("src","/img/shop6.png")
})

