const typing = document.getElementById("typingAnimation");
const word = ["Frontend Developer","Backend Developer"];
let isDeleting = false;
let i=0;
let j=0;
let currentWord = word[i];
function type(){
    if(!isDeleting && j<=currentWord.length){
        typing.textContent = currentWord.substring(0, j++);
        setTimeout(type, 120);
    } else if(isDeleting && j>=0){
        typing.textContent = currentWord.substring(0,j--);
        setTimeout(type,80)
    } else{
        if(!isDeleting){
            isDeleting = true;
            setTimeout(type, 30);
        } else{
            isDeleting = false;
            i = (i +1 ) % word.length;
            currentWord = word[i];
            setTimeout(type, 300)
        }
    }
}
type();

const avatar = document.getElementById('avatar');
const iconJS = document.querySelector('.js');
const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry =>{
        if(entry.target === avatar){
            entry.target.classList.toggle('popUp', entry.isIntersecting);
        }

        if(entry.target === iconJS){
            entry.target.classList.toggle('rotatejs', entry.isIntersecting);
        }
    });
}, {threshold: 0.5})
observer.observe(iconJS);
observer.observe(avatar);

// Hero Section skill
const language = [
    {image: "angular.webp", skill: "Angular"},
    {image: "js.webp", skill: "JavaScript"},
    {image: "node-js.webp", skill: "Node.js"},
    {image: "mongodb.webp", skill: "MongoDB"}
]

const langContainer = document.getElementById('languageContainer');
language.forEach(l=>{
    const skill = document.createElement("div");
    skill.classList.add('block-language');
    skill.innerHTML = `
        <img src="./images/skill-logo/${l.image}" alt="#">
        ${l.skill}
    `;
    langContainer.appendChild(skill);
})

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

function closeMenu(){
    navLinks.classList.remove("active");
    hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open navigation");
}

hamburger.addEventListener("click", ()=>{
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    hamburger.setAttribute("aria-expanded", isOpen);
    hamburger.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

    hamburger.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
});

navLinks.querySelectorAll("a").forEach(link =>{
    link.addEventListener("click", closeMenu);
});


const sections = document.querySelectorAll('section');
const navs = document.querySelectorAll('.nav');

const obser = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
        if(entry.isIntersecting){
            navs.forEach(link=>{
                link.classList.remove('active');
            });
            const activeLink = document.querySelector(
                `a[href="#${entry.target.id}"]`
            );
            activeLink?.classList.add('active');
        }
    });
},{
    threshold: 0.5
});

sections.forEach(section=>{
    obser.observe(section);
})
