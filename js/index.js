let bagItems;
onLoad();

function onLoad(){
  let bagItemsStr= localStorage.getItem('bagItems');
  bagItems=bagItemsStr ? JSON.parse(bagItemsStr): [];
displayItemOnHomePage();
displayBagIcon();
}

function addToBag(itemId){
  bagItems.push(itemId);
  localStorage.setItem('bagItems',JSON.stringify(bagItems));
  displayBagIcon();
  

}
function displayBagIcon(){
 let  bagItemCountElement=document.querySelector('.bag_item_count');
  if(bagItems.length>0){
    bagItemCountElement.style.visibility='visible';
    bagItemCountElement.innerText=bagItems.length;
  }else{
    bagItemCountElement.style.visibility='hidden';
  }
}
function displayItemOnHomePage(){
let itemContainerElement = document.querySelector('.items-container');
if (!itemContainerElement){
  return;
}
 let innerHtml="";
 items.forEach(item=>{
  innerHtml+=`
  <div class="item-container">
                <img class="img-item" src="${item.image}" alt="Item Image">
                <div class="rating">
                    ${item.rating.stars}⭐ | ${item.rating.count}
                </div>
                <div class="company">${item.company}</div>
                <div class="item-name">${item.item_name}</div>
                <div class="price">
                    <span class="current-price">Rs ${item.current_price}</span>
                    <span class="Original-price">Rs ${item.original_price}</span>
                    <span class="discount">(${item.discount_percentage}% OFF)</span>
                </div>
                <button class="btn-add-bag" onclick="addToBag(${item.id})">Add To Bag</button>
  </div>`

 });

itemContainerElement.innerHTML= innerHtml;
}