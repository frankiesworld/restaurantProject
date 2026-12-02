import latteImg from "./latte.jpg";
import toastImg from "./toast.jpg";
import fritterImg from "./fritter.jpg";

function makeMenuPage() {
    const content = document.querySelector('#content');

    //MENU CONTAINER
    const wrapper = document.createElement('div');
    wrapper.classList.add('menu-container');

    //MENU TITLE
    const menuTitle = document.createElement('h2');
    menuTitle.textContent = 'Our Menu';
    wrapper.appendChild(menuTitle);
    
    //MENU ITEMS
    const items = [
        { name: 'Maple Latte', description: 'A rich and creamy latte made with fresh milk and topped with a dollop of foam', price: '$5.50', image: latteImg },
        { name: 'Butter Sugar', description: 'Butter and Sugar on Toasted white bread', price: '$3.00', image: toastImg },
        { name: 'Apple Fritter', description: 'A crispy and golden apple fritter with a sweet topping', price: '$3.50', image: fritterImg },
    ];
    items.forEach(item => {
        const itemContainer = document.createElement('div');
        itemContainer.classList.add('item-container');
        wrapper.appendChild(itemContainer);
        
        const itemName = document.createElement('h3');
        itemName.textContent = item.name;
        itemContainer.appendChild(itemName);
        
        const itemDescription = document.createElement('p');
        itemDescription.textContent = item.description;
        itemContainer.appendChild(itemDescription);
        
        const itemPrice = document.createElement('p');
        itemPrice.classList.add('item-price');
        itemPrice.textContent = `Price: ${item.price}`;
        itemContainer.appendChild(itemPrice);

        const itemImg = document.createElement('img');
        itemImg.classList.add('item-img');
        itemImg.src = item.image;
        itemImg.alt = item.name;
        itemContainer.appendChild(itemImg); 
    });

    content.appendChild(wrapper);
}

export { makeMenuPage };