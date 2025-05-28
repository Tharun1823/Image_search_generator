const accessKey = 'WhtGKkqpGwqRGy2BvH2mBOp-IcqLECzhwirmpQBCRGM';

const searchForm = document.querySelector('form');
const searchInput = document.querySelector('.search-input');
const imagesContainer = document.querySelector('.images-container');
const loadMoreButton = document.querySelector('.loadMoreButton');
let page = 1;
let currentQuery = '';

// Fetch images from Unsplash API
const fetchImages = async (query, pageNo) => {
    if (pageNo === 1) {
        imagesContainer.innerHTML = '';
        loadMoreButton.style.display = "none";
    }

    const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=28&page=${pageNo}&client_id=${accessKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (Array.isArray(data.results) && data.results.length > 0) {
            data.results.forEach(photo => {
                const imageElement = document.createElement('div');
                imageElement.classList.add('imageDiv');
                imageElement.innerHTML = `<img src="${photo.urls.regular}" alt="${photo.alt_description || 'Image'}"/>`;

                const overlayElement = document.createElement('div');
                overlayElement.classList.add('overlay');

                const overlayText = document.createElement('h3');
                overlayText.innerText = photo.alt_description || 'No Description';
                overlayElement.appendChild(overlayText);

                imageElement.appendChild(overlayElement);
                imagesContainer.appendChild(imageElement);
            });

            // Show or hide load more button based on available pages
            if (data.total_pages > pageNo) {
                loadMoreButton.style.display = "block";
            } else {
                loadMoreButton.style.display = "none";
            }
        } else {
            imagesContainer.innerHTML = `<h2>No images found</h2>`;
            loadMoreButton.style.display = "none";
        }

    } catch (error) {
        console.error(error);
        imagesContainer.innerHTML = `<h2>Error fetching images. Try again later.</h2>`;
        loadMoreButton.style.display = "none";
    }
};

// Form submit handler
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const inputText = searchInput.value.trim();
    if (inputText !== '') {
        page = 1;
        currentQuery = inputText;
        fetchImages(currentQuery, page);
    } else {
        imagesContainer.innerHTML = `<h2>Please enter a search query</h2>`;
        loadMoreButton.style.display = "none";
    }
});

// Load more button handler
loadMoreButton.addEventListener('click', () => {
    page++;
    fetchImages(currentQuery, page);
});
