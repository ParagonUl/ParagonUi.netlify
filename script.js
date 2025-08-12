function searchGadget() {
    // Find the input field by its ID
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.toLowerCase();
    
    // Find all the featured gadgets by their class
    const featuredGadgets = document.querySelectorAll('.featured-gadget-link');

    // If the search query is empty, show all gadgets
    if (query === '') {
        featuredGadgets.forEach(gadget => {
            gadget.style.display = 'block';
        });
        return; // Stop the function here
    }

    featuredGadgets.forEach(gadget => {
        const gadgetTitle = gadget.querySelector('h3').textContent.toLowerCase();
        
        if (gadgetTitle.includes(query)) {
            // Show the gadget if it matches
            gadget.style.display = 'block';
        } else {
            // Hide the gadget if it doesn't
            gadget.style.display = 'none';
        }
    });
}

fetch('/.netlify/functions/technews')
  .then(res => res.json())
  .then(data => console.log(data));
  
  
  async function loadTechNews() {
    const newsContainer = document.getElementById('news-container');

    try {
      const res = await fetch('/.netlify/functions/technews');
      const data = await res.json();

      if (!data.articles) {
        newsContainer.innerHTML = "<p>Failed to load news.</p>";
        return;
      }

      data.articles.forEach(article => {
        const card = document.createElement('div');
        card.style.background = "#fff";
        card.style.borderRadius = "10px";
        card.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
        card.style.overflow = "hidden";
        card.style.display = "flex";
        card.style.flexDirection = "column";

        card.innerHTML = `
          <img src="${article.urlToImage || 'https://via.placeholder.com/250'}" 
               alt="${article.title}" 
               style="width:100%; height:150px; object-fit:cover;">
          <div style="padding:15px; flex:1; display:flex; flex-direction:column;">
            <h3 style="font-size:16px; margin:0 0 10px;">${article.title}</h3>
            <p style="flex:1; font-size:14px; color:#555;">${article.description || ''}</p>
            <a href="${article.url}" target="_blank" style="margin-top:10px; color:#007BFF; text-decoration:none;">Read More →</a>
          </div>
        `;
        newsContainer.appendChild(card);
      });
    } catch (error) {
      console.error(error);
      newsContainer.innerHTML = "<p>Could not load news at this time.</p>";
    }
  }

  loadTechNews();

