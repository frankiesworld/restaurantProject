import qrCode from "./qr.png";

function makeHomePage() {
    const content = document.querySelector('#content');


    //Homepage Container
    const wrapper = document.createElement('div');
    wrapper.classList.add('home-container');


    //RESTAURANT NAME
    const storeName = document.createElement('h1');
    storeName.textContent = 'Cafe 10PM';
    wrapper.appendChild(storeName);
    content.appendChild(wrapper);

    //RESTAURANT DESCRIPTION
    const description = document.createElement('p');
    description.textContent = 'Coffee sourced from the jungles of Lao. Support us on our journey by purchasing a drink.';
    wrapper.appendChild(description);
    content.appendChild(wrapper);

    //QR IMAGE
    const qrImage = document.createElement('img');
    qrImage.src = qrCode;
    qrImage.alt = 'QR Code';
    wrapper.appendChild(qrImage);
    content.appendChild(wrapper);

}









export{makeHomePage}