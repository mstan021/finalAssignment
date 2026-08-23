//this code is extremely similar to my last SPA since it ended up working so well
document.addEventListener("DOMContentLoaded", () => {
  const contentDiv = document.getElementById("content");
  const dynamicApp = document.getElementById("dynamicApp");
  const pages = {
    home: `<h1 class="alignCenter">Adopt, <b>don't</b> shop!</h1>
           <h3 class="alignCenter"><i>Welcome to cat.luvrs, we are a site dedicated to education and resources regarding pet adoption!</i></h3><br/>
           <p class="alignCenter">We took the previous concept of our last site and are now expanding our horizons to adoption for all animals, no longer only cats, for this final assignment! Now including JavaScript to make a Single-Page-Application, keeping everything cleaner and easier to navigate.</p>
           <p class="alignCenter">Please take a look at our compiled information, our linked support contacts, and everything else our site has to offer! Please enjoy your stay, and remember to <i>adopt</i>, NOT shop!</p><br/>
           <img>`,

    information: `<h1 class="alignCenter">Important Adoption Information.</h1>
            <h3 class="alignCenter"><i>This is where all the starting info for adoption is linked to!</i></h3><br/>
            <p class="alignCenter">Adopting an animal, especially one from a shelter, is a huge responsibity, and you have to know a lot about the animal you're adopting before you jump into it! Below are some links that can assist in knowing what to purchase to prepare for a new animal, what to do at a rescue shelter, information on temporary fostering, animal rescue organization information and links to volunteer opportunities! Please, take a long look and consider if you have the means to take on an animal!</p>
            <ul style="display:flex;"><li><a href="https://jaxhumane.org/pet-help/pet-owner-assistance/">Pet Care</a></li><li><a href="https://jaxhumane.org/adopt/?gad_source=1&gad_campaignid=15929366597&gbraid=0AAAAADN5aP3R0FF4FxoVuKN1-JqNxl3LF&gclid=CjwKCAjwtKrUBhAhEiwAr77ZokowUizGoKJUP1uzG0sq-L0qSTXYT5giXyzNdMSX-6Py6JcuBw13lhoCXzsQAvD_BwE">Shelter Information</a></li><li><a href="https://www.jacksonville.gov/departments/office-of-administrative-services/animal-care-and-protective-services/foster-a-pet">Fostering Information</a></li><li><a href="https://jaxhumane.org/adopt/?gad_source=1&gad_campaignid=15920933646&gbraid=0AAAAADN5aP3r3-h9OMp-jx7i96m6UfQ3y&gclid=CjwKCAjwkaXUBhASEiwAZI3dswNhGlOILosWoIEJTsHgz0HAQZd0kGAJojRXsDGVoSHQ7f4uZEggpxoC-rEQAvD_BwE">Animal Rescue</a></li><li><a href="https://www.jacksonville.gov/departments/office-of-administrative-services/animal-care-and-protective-services/volunteer">Volunteer</a></li></ul>`,

    contact: `<h1 class="alignCenter">Contact Information & External Links.</h1>
              <h3 class="alignCenter"><i>Get in contact with a shelter, volunteer group, or other support!</i></h3><br/>
              <p class="alignCenter">The list below provides contact information that includes the name of the desired establishment, their phone number, and their business e-mail!</p>
              <ul class="alignCenter"><li><b>JAX Humane Society Adoption</b> - adoptions@jaxhumane.org</li> <li><b>JAX Humane Society Volunteering</b> - 904.493.4569 , volunteer@jaxhumane.org</li> <li><b>EveryPet Vet</b> - 904.425.0005</li> <li><b>Pet Poison Helpline</b> - 855.426.4435</li></ul>`,
  };

  window.addEventListener("load", function () {
    let i = 0;
    for (let key in pages) {
      let li = document.createElement("li");
      li.innerHTML = `<a href="#${key}" class="${
        i == 0 ? "active" : ""
      }">${key}</a>`;
      dynamicApp.appendChild(li);
      i++;
    }
  });
    
      function loadPage(hash) {
    const page = hash.replace("#", "");
    contentDiv.innerHTML = pages[page] || pages.home;
    setActiveLink(page);
  }

  function setActiveLink(page) {
    links = document.querySelectorAll("nav ul li a");
    links.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href").includes(page));
    });
  }

  window.addEventListener("hashchange", () => {
    loadPage(window.location.hash);
  });

  loadPage(window.location.hash);
});