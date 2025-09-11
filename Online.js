const productcontainer=document.getElementById("productContainer");
const cartcon=document.getElementById("cartcontainer");
const feedbackelement=document.getElementById("feedback");
const clearcartbtn=document.getElementById("clickli");
const sortbyprices=document.getElementById("sortbyprice");
const product=[{
    id:1,
    name:"laptop",
    price:50000,
},
{
    id:2,
    name:"phone",
    price:20000,
},{
    id:3,
    name:"Tablet",
    price:5000,
},{
    id:4,
    name:"Smart Watch",
    price:3000,
},{
    id:6,
    name:"headset",
    price:5000,
},];
const Cart=[];
clearcartbtn.addEventListener("click",clearcart);
sortbyprices.addEventListener("click",sortbyprice);
function clearcart(){
     Cart.length=0;
     renderCartDetails();
updateuserfb("Cart is cleared","success");
}
function sortbyprice(){
   Cart.sort(function(item1,item2){
        return item1.price-item2.price;
    });
    renderCartDetails();
}
function renderProductDetails(){
    product.forEach(function(item){
    const {id,name,price}=item;
    const producrow=`
    <div class="product">
    <p>${name} -Rs. ${price} </p>
    <button onclick="addtocart(${id})">Add to Cart</button>
    </div>`;
     productcontainer.insertAdjacentHTML("beforeend",producrow);
//  <div class="product">
//             <p> Laptop -rs-20000</p>
//             <button> Add to Cart</button>
//         </div>
// const divelement=document.createElement("div");
// divelement.className="product";
// divelement.innerHTML=`<p>${item.name} -Rs. ${item.price} </p>
//     <button>Add to Cart</button>`;
//      productcontainer.appendChild(divelement);

});
}
function renderCartDetails(){
    cartcon.innerHTML="";
    Cart.forEach(function(pro){
    const{id,name,price}=pro;
const cartrow=`<div class="product">
                 <p>${name} -Rs. ${price}  </p>
                <button onclick="removefromcart(${id})">Remove</button> 
            </div>`;
             cartcon.insertAdjacentHTML("beforeend",cartrow);
});
// let totalprice=0;
// for(let i=0;i<Cart.length;i++){
//     totalprice=totalprice+Cart[i].price;
// }
const totalprice=Cart.reduce(function(acc,curprod){
    return acc+curprod.price;
    
},0);
document.getElementById("totalprices").textContent=`Rs.${totalprice}`;
}
function addtocart(id){
    //check if the product is already in the cart
    const isproductthere=Cart.some((pro)=>{
        return pro.id===id;

    });
    if(isproductthere) {
//        
updateuserfb(`Item already added to the Cart`,"error");
        // feedbackelement.textContent=`${ producttoadd.name} already added to Cart`;
        return;
    }
    const producttoadd=product.find(function(items){
return items.id===id;
    });
Cart.push(producttoadd);
 renderCartDetails();

             updateuserfb(`${producttoadd.name} is Added to Cart`,"success");
} 
function removefromcart(id){
    const pro=Cart.find((product)=>product.id===id); 
const proindex=Cart.findIndex((product)=>product .id===id);
Cart.splice(proindex,1);
updateuserfb(`${pro.name} is removed`,"error");
 renderCartDetails();

}
let timerid;
function updateuserfb(msg,type){
                clearTimeout(timerid);
feedbackelement.style.display="block";
                if(type==="success"){
                    feedbackelement.style.backgroundColor="green";
                }
                if(type==="error"){
                     feedbackelement.style.backgroundColor="red";
                }
                feedbackelement.textContent=msg;
                 timerid=setTimeout(function(){
                    feedbackelement.style.display="none";

                },3000);   
  }


 renderProductDetails();