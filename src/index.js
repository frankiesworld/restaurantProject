import { makeHomePage } from "./home.js";
import { makeMenuPage } from "./menu.js";
import { makeContactPage } from "./contact.js";
import "./styles.css";

const homeBtn= document.getElementById('home-btn');
homeBtn.addEventListener('click', () => {
    document.querySelector('#content').innerHTML = '';
    makeHomePage();
});

const menuBtn = document.getElementById('menu-btn');
menuBtn.addEventListener('click', () => {
    document.querySelector('#content').innerHTML = '';
    makeMenuPage();
});

const contactBtn = document.getElementById('contact-btn');
contactBtn.addEventListener('click', () => {
    document.querySelector('#content').innerHTML = '';
    makeContactPage();
});







makeHomePage();
makeMenuPage();
makeContactPage();