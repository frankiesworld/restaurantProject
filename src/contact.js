function makeContactPage() {
    const content = document.querySelector('#content');

    const wrapper = document.createElement('div');
    wrapper.classList.add('contact-container');
    
    const contactTitle = document.createElement('h2');
    contactTitle.textContent = 'Contact Us';
    wrapper.appendChild(contactTitle);

    const address = document.createElement('p');
    address.textContent = '123 Main St, Anytown, USA';
    wrapper.appendChild(address);
    
    const phone = document.createElement('p');
    phone.textContent = '123-456-7890';
    wrapper.appendChild(phone);
    
    const email = document.createElement('p');
    email.textContent = 'info@cafe10pm.com';
    wrapper.appendChild(email);

    content.appendChild(wrapper);
}



export { makeContactPage };