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


const projectContainer = document.querySelector('.project-grid');
const projects = [
    {
        img: "login-project.png",
        isInDevelopment: true,
        title: "Class Management System (login)",
        description: "A web application for manging classes, students, and course record.",
        language: ["Angular", "Express.js", "MongoDB"],
        linkDemo: "",
        linkCode: "https://github.com/codewithte/class_management_system"
    },
    {
        img: "restaurant.png",
        isInDevelopment: true,
        title: "Restaurant Management System",
        description: "A system for managing menus, orders, tables, and daily sales in a restaurant.",
        language: ["Angular", "Node.js", "MongoDB"],
        linkDemo: "",
        linkCode: "https://github.com/codewithte/restaurant_management"
    },
    {
        img: "portfolio.png",
        isInDevelopment: false,
        title: "Personal Portfolio (ZenCode)",
        description: "My personal portfolio website to showcase my profile, skills, and projects.",
        language: ["HTML", "CSS", "JavaScript"],
        linkDemo: "",
        linkCode: "https://github.com/codewithte/my_portfolio"
    },
    {
        img: "crudForm.webp",
        isInDevelopment: false,
        title: "CRUD Form",
        description: "Using function create, read, update, and delete.",
        language: ["HTML", "CSS", "JavaScript"],
        linkDemo: "https://crud-form-beta.vercel.app/",
        linkCode: "https://github.com/codewithte/CRUD_Form"
    },
    {
        img: "portfolio1.png",
        isInDevelopment: false,
        title: "Old Portfolio (ZenCode)",
        description: "y personal portfolio website to showcase my profile, skills, and projects.",
        language: ["HTML", "CSS", "JavaScript"],
        linkDemo: "https://portfolio-chi-ten-60.vercel.app/",
        linkCode: "https://github.com/codewithte/portfolio"
    }
];

projects.forEach(p=>{
    const projectCard = document.createElement("article");
    projectCard.classList.add("project-card");
    projectCard.classList.add("view-popup");
    const lang = p.language.map(l=> `<span>${l}</span>`).join("");
    projectCard.innerHTML = `
        <div class="project-image">
            <img src="images/projects/${p.img}">
            ${p.isInDevelopment ? '<span class="project-status notyet">In Development</span>' : '<span class="project-status completed">Completed</span>' }
        </div>

        <div class="project-info">
            <h3>${p.title}</h3>
            <p>
             ${p.description}
            </p>

            <div class="project-tech">
            ${lang}
            </div>

            <div class="project-links">
            ${!p.linkDemo ? "" : `<a href="${p.linkDemo}" target="_blank"><i class="fa-solid fa-play"></i> View Demo </a>`}
            ${!p.linkCode ? "" : `<a href="${p.linkCode}" target="_blank">
                  <i class="fa-brands fa-github"></i> Code
                </a>`}
            </div>
        </div>     
        `;
    projectContainer.appendChild(projectCard);
})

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
