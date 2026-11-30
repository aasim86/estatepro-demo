
/* =====================================
   ESTATEPRO - WEBSITE INTERACTIONS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

  // PROPERTY SEARCH
  const searchForm = document.getElementById("propertySearch");

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const listingType = document.getElementById("listingType").value;
      const propertyType = document.getElementById("propertyType").value;
      const location = document.getElementById("locationSearch").value
        .trim()
        .toLowerCase();

      const cards = document.querySelectorAll(".property-card");
      let visibleCount = 0;

      cards.forEach((card) => {
        const cardType = card.dataset.type;
        const cardProperty = card.dataset.property;
        const cardLocation = card.dataset.location.toLowerCase();

        const matchesListing =
          listingType === "all" || listingType === cardType;

        const matchesProperty =
          propertyType === "all" || propertyType === cardProperty;

        const matchesLocation =
          location === "" || cardLocation.includes(location);

        const showCard =
          matchesListing && matchesProperty && matchesLocation;

        card.style.display = showCard ? "" : "none";

        if (showCard) {
          visibleCount++;
        }
      });

      let message = document.getElementById("searchMessage");

      if (!message) {
        message = document.createElement("p");
        message.id = "searchMessage";
        message.style.textAlign = "center";
        message.style.marginTop = "22px";
        message.style.color = "#123d30";
        message.style.fontWeight = "600";

        const propertySection = document.querySelector(".properties-section");
        if (propertySection) {
          propertySection.prepend(message);
        }
      }

      if (message) {
        message.textContent = visibleCount > 0
          ? `${visibleCount} matching properties found.`
          : "No matching properties found. Try another search.";
      }

      const propertySection = document.querySelector(".properties-section");

      if (propertySection) {
        propertySection.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  }

  // CURRENT YEAR IN FOOTER
  const footerCopyright = document.querySelector(".site-footer small");

  if (footerCopyright) {
    footerCopyright.textContent =
      `© ${new Date().getFullYear()} EstatePro. Demo website template. All rights reserved.`;
  }

});
