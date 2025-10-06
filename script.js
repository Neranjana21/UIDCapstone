// Pet Data
const pets = [
    {
        id: 1,
        name: "Max",
        breed: "Golden Retriever",
        type: "dog",
        age: "adult",
        ageText: "3 years",
        size: "large",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400&h=300&fit=crop",
        description: "Max is a friendly and energetic Golden Retriever who loves to play fetch and go on long walks. He's great with kids and other pets!",
        location: "Happy Paws Shelter, Downtown",
        features: {
            vaccinated: true,
            trained: true,
            neutered: true,
            health: true
        },
        activity: "high",
        living: "house"
    },
    {
        id: 2,
        name: "Luna",
        breed: "Siamese Cat",
        type: "cat",
        age: "young",
        ageText: "1 year",
        size: "small",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1513245543132-31f507417b26?w=400&h=300&fit=crop",
        description: "Luna is a beautiful Siamese cat with striking blue eyes. She's playful, affectionate, and loves to cuddle on the couch.",
        location: "Whiskers Cat Rescue",
        features: {
            vaccinated: true,
            trained: false,
            neutered: true,
            health: true
        },
        activity: "moderate",
        living: "apartment"
    },
    {
        id: 3,
        name: "Charlie",
        breed: "Beagle Mix",
        type: "dog",
        age: "adult",
        ageText: "4 years",
        size: "medium",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400&h=300&fit=crop",
        description: "Charlie is a sweet Beagle mix with a gentle temperament. He's perfect for families and loves belly rubs!",
        location: "Rescue Haven Center",
        features: {
            vaccinated: true,
            trained: true,
            neutered: true,
            health: true
        },
        activity: "moderate",
        living: "house"
    },
    {
        id: 4,
        name: "Bella",
        breed: "Persian Cat",
        type: "cat",
        age: "adult",
        ageText: "2 years",
        size: "small",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=400&h=300&fit=crop",
        description: "Bella is an elegant Persian cat who enjoys a quiet environment. She's independent but loves attention on her terms.",
        location: "Feline Friends Sanctuary",
        features: {
            vaccinated: true,
            trained: false,
            neutered: true,
            health: true
        },
        activity: "low",
        living: "apartment"
    },
    {
        id: 5,
        name: "Rocky",
        breed: "German Shepherd",
        type: "dog",
        age: "adult",
        ageText: "5 years",
        size: "large",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1568572933382-74d440642117?w=400&h=300&fit=crop",
        description: "Rocky is a loyal and protective German Shepherd. He's well-trained and would make an excellent family guardian.",
        location: "K9 Rescue Center",
        features: {
            vaccinated: true,
            trained: true,
            neutered: true,
            health: true
        },
        activity: "high",
        living: "house"
    },
    {
        id: 6,
        name: "Mittens",
        breed: "Tabby Cat",
        type: "cat",
        age: "young",
        ageText: "8 months",
        size: "small",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=400&h=300&fit=crop",
        description: "Mittens is a playful tabby kitten full of energy and curiosity. She loves toys and exploring new places!",
        location: "Cozy Cat Cafe",
        features: {
            vaccinated: true,
            trained: false,
            neutered: false,
            health: true
        },
        activity: "high",
        living: "apartment"
    },
    {
        id: 7,
        name: "Duke",
        breed: "Labrador Retriever",
        type: "dog",
        age: "senior",
        ageText: "8 years",
        size: "large",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1611003228941-98852ba62227?w=400&h=300&fit=crop",
        description: "Duke is a gentle senior dog who loves peaceful walks and afternoon naps. He's perfect for a calm household.",
        location: "Senior Paws Sanctuary",
        features: {
            vaccinated: true,
            trained: true,
            neutered: true,
            health: true
        },
        activity: "low",
        living: "house"
    },
    {
        id: 8,
        name: "Whiskers",
        breed: "Maine Coon",
        type: "cat",
        age: "adult",
        ageText: "3 years",
        size: "medium",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?w=400&h=300&fit=crop",
        description: "Whiskers is a majestic Maine Coon with a fluffy coat and friendly personality. He gets along well with everyone!",
        location: "Big Cat Rescue",
        features: {
            vaccinated: true,
            trained: false,
            neutered: true,
            health: true
        },
        activity: "moderate",
        living: "house"
    },
    {
        id: 9,
        name: "Daisy",
        breed: "Poodle Mix",
        type: "dog",
        age: "young",
        ageText: "1.5 years",
        size: "small",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?w=400&h=300&fit=crop",
        description: "Daisy is an adorable poodle mix with hypoallergenic fur. She's smart, playful, and loves learning new tricks!",
        location: "Small Breeds Haven",
        features: {
            vaccinated: true,
            trained: true,
            neutered: true,
            health: true
        },
        activity: "moderate",
        living: "apartment"
    },
    {
        id: 10,
        name: "Shadow",
        breed: "Black Cat",
        type: "cat",
        age: "adult",
        ageText: "4 years",
        size: "small",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1529778873920-4da4926a72c2?w=400&h=300&fit=crop",
        description: "Shadow is a mysterious black cat with golden eyes. He's quiet, affectionate, and loves windowsill naps.",
        location: "Black Cat Society",
        features: {
            vaccinated: true,
            trained: false,
            neutered: true,
            health: true
        },
        activity: "low",
        living: "apartment"
    },
    {
        id: 11,
        name: "Cooper",
        breed: "Border Collie",
        type: "dog",
        age: "adult",
        ageText: "2 years",
        size: "medium",
        gender: "Male",
        image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop",
        description: "Cooper is an intelligent Border Collie who excels at agility and needs mental stimulation. Perfect for active families!",
        location: "Working Dog Rescue",
        features: {
            vaccinated: true,
            trained: true,
            neutered: true,
            health: true
        },
        activity: "high",
        living: "farm"
    },
    {
        id: 12,
        name: "Princess",
        breed: "Ragdoll Cat",
        type: "cat",
        age: "young",
        ageText: "10 months",
        size: "medium",
        gender: "Female",
        image: "https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400&h=300&fit=crop",
        description: "Princess is a beautiful Ragdoll with the softest fur. She's gentle, loving, and enjoys being carried around.",
        location: "Luxury Cat Lounge",
        features: {
            vaccinated: true,
            trained: false,
            neutered: true,
            health: true
        },
        activity: "low",
        living: "apartment"
    }
];

// State
let favorites = [];
let currentModalPet = null;
let currentFilters = {
    type: 'all',
    age: 'all',
    size: 'all',
    search: ''
};
let quizAnswers = {};
let currentQuestion = 1;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderPets();
    updateFavoritesCount();
    setupEventListeners();
});

function setupEventListeners() {
    // Search
    document.getElementById('searchInput').addEventListener('input', (e) => {
        currentFilters.search = e.target.value.toLowerCase();
        renderPets();
    });

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const type = this.dataset.type;
            const age = this.dataset.age;
            const size = this.dataset.size;

            if (type) {
                document.querySelectorAll('[data-type]').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilters.type = type;
            }
            if (age) {
                document.querySelectorAll('[data-age]').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilters.age = age;
            }
            if (size) {
                document.querySelectorAll('[data-size]').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilters.size = size;
            }

            renderPets();
        });
    });

    // Quiz options
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', function() {
            this.parentElement.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
            this.classList.add('selected');
        });
    });

    // Gallery scroll
    const gallery = document.getElementById('petGallery');
    let isDown = false;
    let startX;
    let scrollLeft;

    gallery.addEventListener('mousedown', (e) => {
        isDown = true;
        startX = e.pageX - gallery.offsetLeft;
        scrollLeft = gallery.scrollLeft;
    });

    gallery.addEventListener('mouseleave', () => {
        isDown = false;
    });

    gallery.addEventListener('mouseup', () => {
        isDown = false;
    });

    gallery.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - gallery.offsetLeft;
        const walk = (x - startX) * 2;
        gallery.scrollLeft = scrollLeft - walk;
    });
}

function renderPets() {
    const gallery = document.getElementById('petGallery');
    const filteredPets = pets.filter(pet => {
        const matchType = currentFilters.type === 'all' || pet.type === currentFilters.type;
        const matchAge = currentFilters.age === 'all' || pet.age === currentFilters.age;
        const matchSize = currentFilters.size === 'all' || pet.size === currentFilters.size;
        const matchSearch = !currentFilters.search || 
            pet.name.toLowerCase().includes(currentFilters.search) ||
            pet.breed.toLowerCase().includes(currentFilters.search) ||
            pet.description.toLowerCase().includes(currentFilters.search);

        return matchType && matchAge && matchSize && matchSearch;
    });

    document.getElementById('resultsCount').textContent = filteredPets.length;

    gallery.innerHTML = filteredPets.map((pet, index) => `
        <div class="pet-card" style="animation-delay: ${index * 0.1}s">
            <div class="pet-card-header">
                <img src="${pet.image}" alt="${pet.name}" class="pet-image" loading="lazy">
                <button class="favorite-btn ${favorites.includes(pet.id) ? 'active' : ''}" onclick="toggleFavorite(${pet.id}, event)">
                    <i class="${favorites.includes(pet.id) ? 'fas' : 'far'} fa-heart"></i>
                </button>
            </div>
            <div class="pet-info">
                <h3 class="pet-name">${pet.name}</h3>
                <p class="pet-breed">${pet.breed}</p>
                <div class="pet-badges">
                    <span class="badge badge-age">${pet.ageText}</span>
                    <span class="badge badge-size">${pet.size}</span>
                    <span class="badge badge-gender">${pet.gender}</span>
                </div>
                <p class="pet-description">${pet.description.substring(0, 100)}...</p>
                <div class="pet-actions">
                    <button class="btn-view" onclick="openPetModal(${pet.id})">View Details</button>
                    <button class="btn-adopt" onclick="startAdoptionFor(${pet.id})">Adopt Me</button>
                </div>
            </div>
        </div>
    `).join('');
}

function toggleFavorite(petId, event) {
    event.stopPropagation();
    const index = favorites.indexOf(petId);
    
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(petId);
    }

    updateFavoritesCount();
    renderPets();
}

function updateFavoritesCount() {
    document.querySelector('.favorites-count').textContent = favorites.length;
}

function clearFilters() {
    currentFilters = {
        type: 'all',
        age: 'all',
        size: 'all',
        search: ''
    };
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.filter-btn[data-type="all"]')[0].classList.add('active');
    document.querySelectorAll('.filter-btn[data-age="all"]')[0].classList.add('active');
    document.querySelectorAll('.filter-btn[data-size="all"]')[0].classList.add('active');
    renderPets();
}

function openPetModal(petId) {
    const pet = pets.find(p => p.id === petId);
    if (!pet) return;
    currentModalPet = pet;

    document.getElementById('modalImage').src = pet.image;
    document.getElementById('modalName').textContent = pet.name;
    document.getElementById('modalBreed').textContent = pet.breed;
    document.getElementById('modalDescription').textContent = pet.description;
    
    document.getElementById('modalBadges').innerHTML = `
        <span class="badge badge-age">${pet.ageText}</span>
        <span class="badge badge-size">${pet.size}</span>
        <span class="badge badge-gender">${pet.gender}</span>
    `;

    document.getElementById('modalFeatures').innerHTML = `
        <div class="feature-item">
            <i class="fas ${pet.features.vaccinated ? 'fa-check-circle' : 'fa-times-circle'}"></i>
            <span>Vaccinated</span>
        </div>
        <div class="feature-item">
            <i class="fas ${pet.features.trained ? 'fa-check-circle' : 'fa-times-circle'}"></i>
            <span>House Trained</span>
            </div>
        <div class="feature-item">
            <i class="fas ${pet.features.neutered ? 'fa-check-circle' : 'fa-times-circle'}"></i>
            <span>Spayed/Neutered</span>
        </div>
        <div class="feature-item">
            <i class="fas ${pet.features.health ? 'fa-check-circle' : 'fa-times-circle'}"></i>
            <span>Health Checked</span>
        </div>
    `;

    const favoriteBtn = document.getElementById('modalFavorite');
    favoriteBtn.className = favorites.includes(petId) ? 'favorite-btn active' : 'favorite-btn';
    favoriteBtn.innerHTML = `<i class="${favorites.includes(petId) ? 'fas' : 'far'} fa-heart"></i>`;
    favoriteBtn.onclick = (e) => {
        toggleFavorite(petId, e);
        favoriteBtn.className = favorites.includes(petId) ? 'favorite-btn active' : 'favorite-btn';
        favoriteBtn.innerHTML = `<i class="${favorites.includes(petId) ? 'fas' : 'far'} fa-heart"></i>`;
    };

    document.getElementById('petModal').classList.add('active');
}

function closeModal() {
    document.getElementById('petModal').classList.remove('active');
}

function scrollGallery(direction) {
    const gallery = document.getElementById('petGallery');
    const scrollAmount = 350;
    gallery.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
    });
}

function scrollToPets() {
    document.getElementById('pets').scrollIntoView({ behavior: 'smooth' });
}

function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// Quiz Functions
function openQuiz() {
    document.getElementById('quizModal').classList.add('active');
    resetQuiz();
}

function closeQuiz() {
    document.getElementById('quizModal').classList.remove('active');
    resetQuiz();
}

function resetQuiz() {
    currentQuestion = 1;
    quizAnswers = {};
    document.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('active'));
    document.querySelector('[data-question="1"]').classList.add('active');
    document.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('selected'));
    document.querySelectorAll('.progress-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === 0);
    });
    document.getElementById('prevBtn').style.display = 'none';
    document.getElementById('nextBtn').textContent = 'Next';
    document.getElementById('quizResults').classList.remove('active');
    document.querySelector('.quiz-header').style.display = 'block';
    document.querySelector('.quiz-progress').style.display = 'flex';
    document.querySelectorAll('.quiz-question').forEach(q => q.style.display = 'none');
    document.querySelector('[data-question="1"]').style.display = 'block';
    document.querySelector('.quiz-buttons').style.display = 'flex';
}

function nextQuestion() {
    const currentQuestionEl = document.querySelector(`.quiz-question[data-question="${currentQuestion}"]`);
    const selected = currentQuestionEl.querySelector('.quiz-option.selected');
    
    if (!selected) {
        alert('Please select an option');
        return;
    }

    quizAnswers[currentQuestion] = selected.dataset.value;

    if (currentQuestion < 3) {
        currentQuestion++;
        document.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('active'));
        document.querySelector(`.quiz-question[data-question="${currentQuestion}"]`).classList.add('active');
        
        document.querySelectorAll('.progress-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i < currentQuestion);
        });

        document.getElementById('prevBtn').style.display = 'block';
        
        if (currentQuestion === 3) {
            document.getElementById('nextBtn').textContent = 'See Results';
        }
    } else {
        showQuizResults();
    }
}

function previousQuestion() {
    if (currentQuestion > 1) {
        currentQuestion--;
        document.querySelectorAll('.quiz-question').forEach(q => q.classList.remove('active'));
        document.querySelector(`.quiz-question[data-question="${currentQuestion}"]`).classList.add('active');
        
        document.querySelectorAll('.progress-dot').forEach((dot, i) => {
            dot.classList.toggle('active', i < currentQuestion);
        });

        if (currentQuestion === 1) {
            document.getElementById('prevBtn').style.display = 'none';
        }
        
        document.getElementById('nextBtn').textContent = 'Next';
    }
}

function showQuizResults() {
    const matches = pets.filter(pet => {
        let score = 0;
        
        // Match living situation
        if (quizAnswers[1] === pet.living || pet.living === 'house') score++;
        
        // Match activity level
        if (quizAnswers[2] === pet.activity) score += 2;
        
        // Match pet type preference
        if (quizAnswers[3] === 'either' || quizAnswers[3] === pet.type) score += 2;
        
        return score > 0;
    }).sort((a, b) => {
        let scoreA = 0, scoreB = 0;
        
        if (quizAnswers[1] === a.living || a.living === 'house') scoreA++;
        if (quizAnswers[2] === a.activity) scoreA += 2;
        if (quizAnswers[3] === 'either' || quizAnswers[3] === a.type) scoreA += 2;
        
        if (quizAnswers[1] === b.living || b.living === 'house') scoreB++;
        if (quizAnswers[2] === b.activity) scoreB += 2;
        if (quizAnswers[3] === 'either' || quizAnswers[3] === b.type) scoreB += 2;
        
        return scoreB - scoreA;
    }).slice(0, 3);

    document.getElementById('resultCards').innerHTML = matches.map(pet => `
        <div class="result-card" onclick="openPetModal(${pet.id}); closeQuiz();">
            <img src="${pet.image}" alt="${pet.name}">
            <div>
                <h4>${pet.name}</h4>
                <p style="color: #64748b;">${pet.breed}</p>
                <div style="display: flex; gap: 0.5rem; margin-top: 0.5rem;">
                    <span class="badge badge-age">${pet.ageText}</span>
                    <span class="badge badge-size">${pet.size}</span>
                </div>
            </div>
        </div>
    `).join('');

    document.querySelector('.quiz-header').style.display = 'none';
    document.querySelector('.quiz-progress').style.display = 'none';
    document.querySelectorAll('.quiz-question').forEach(q => q.style.display = 'none');
    document.querySelector('.quiz-buttons').style.display = 'none';
    document.getElementById('quizResults').classList.add('active');
}

function retakeQuiz() {
    resetQuiz();
}

function startAdoption() {
    const pet = currentModalPet;
    if (pet) {
        window.location.href = `adoption-form.html?pet=${encodeURIComponent(JSON.stringify(pet))}`;
    } else {
        window.location.href = 'adoption-form.html';
    }
}

function startAdoptionFor(petId) {
    const pet = pets.find(p => p.id === petId);
    if (pet) {
        window.location.href = `adoption-form.html?pet=${encodeURIComponent(JSON.stringify(pet))}`;
    } else {
        window.location.href = 'adoption-form.html';
    }
}

// Close modals on outside click
document.getElementById('petModal').addEventListener('click', (e) => {
    if (e.target.id === 'petModal') closeModal();
});

document.getElementById('quizModal').addEventListener('click', (e) => {
    if (e.target.id === 'quizModal') closeQuiz();
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
            document.querySelector('.nav-links').classList.remove('active');
        }
    });
});

// Favorites functionality
function goToFavorites() {
    window.location.href = 'favorites.html';
}

// Initialize favorites count on page load
function initializeFavorites() {
    const favorites = JSON.parse(localStorage.getItem('favoritePets') || '[]');
    const countElement = document.querySelector('.favorites-count');
    if (countElement) {
        countElement.textContent = favorites.length;
    }
}

// Add to favorites
function addToFavorites(petId) {
    const pet = pets.find(p => p.id === petId);
    if (!pet) return;
    
    let favorites = JSON.parse(localStorage.getItem('favoritePets') || '[]');
    
    // Check if already in favorites
    if (favorites.find(f => f.id === petId)) {
        return; // Already in favorites
    }
    
    favorites.push(pet);
    localStorage.setItem('favoritePets', JSON.stringify(favorites));
    
    // Update favorites count
    const countElement = document.querySelector('.favorites-count');
    if (countElement) {
        countElement.textContent = favorites.length;
    }
    
    // Show success message
    alert(`${pet.name} added to favorites!`);
}

// Remove from favorites
function removeFromFavorites(petId) {
    let favorites = JSON.parse(localStorage.getItem('favoritePets') || '[]');
    favorites = favorites.filter(pet => pet.id !== petId);
    localStorage.setItem('favoritePets', JSON.stringify(favorites));
    
    // Update favorites count
    const countElement = document.querySelector('.favorites-count');
    if (countElement) {
        countElement.textContent = favorites.length;
    }
}

// Toggle favorite status
function toggleFavorite(petId) {
    const pet = pets.find(p => p.id === petId);
    if (!pet) return;
    
    let favorites = JSON.parse(localStorage.getItem('favoritePets') || '[]');
    const isFavorited = favorites.find(f => f.id === petId);
    
    if (isFavorited) {
        removeFromFavorites(petId);
    } else {
        addToFavorites(petId);
    }
    
    // Update button appearance
    updateFavoriteButton(petId, !isFavorited);
}

// Update favorite button appearance
function updateFavoriteButton(petId, isFavorited) {
    const button = document.querySelector(`[data-pet-id="${petId}"] .btn-favorite`);
    if (button) {
        if (isFavorited) {
            button.classList.add('favorited');
            button.innerHTML = '<i class="fas fa-heart"></i>';
        } else {
            button.classList.remove('favorited');
            button.innerHTML = '<i class="far fa-heart"></i>';
        }
    }
}

// Quiz: 4 specific questions provided by user
const quizQuestions = [
    {
        // 🐾 1. Lifestyle & Routine
        question: "How would you describe your daily routine and activity level?",
        options: [
            { text: "Very active — I love outdoor adventures", value: "lifestyle_very_active" },
            { text: "Moderately active — I enjoy walks and casual playtime", value: "lifestyle_moderate" },
            { text: "Mostly indoors — I prefer calm, cozy environments", value: "lifestyle_low" },
            { text: "Busy — I have limited time at home", value: "lifestyle_busy" }
        ]
    },
    {
        // 🏡 2. Living Environment
        question: "What kind of space do you live in?",
        options: [
            { text: "Large house with yard", value: "env_yard" },
            { text: "Apartment or small flat", value: "env_apartment" },
            { text: "Shared living or dorm", value: "env_shared" },
            { text: "Rural / open space", value: "env_rural" }
        ]
    },
    {
        // ❤️ 3. Personality Match
        question: "Which trait best describes your ideal pet’s personality?",
        options: [
            { text: "Playful and energetic", value: "pers_playful" },
            { text: "Calm and affectionate", value: "pers_calm" },
            { text: "Independent and low-maintenance", value: "pers_independent" },
            { text: "Loyal and protective", value: "pers_protective" }
        ]
    },
    {
        // 🍖 4. Care Preferences
        question: "How much time are you comfortable spending on daily pet care?",
        options: [
            { text: "A lot — I love grooming and training", value: "care_high" },
            { text: "Moderate — I can handle regular walks and feeding", value: "care_moderate" },
            { text: "Minimal — I prefer a pet that mostly takes care of itself", value: "care_low" }
        ]
    }
];

// Quiz variables are already declared above

function openQuiz() {
    document.getElementById('quizModal').classList.add('active');
    resetQuiz();
}

function resetQuiz() {
    currentQuizQuestion = 0;
    quizAnswers = [];
    const header = document.querySelector('.quiz-header');
    const progress = document.querySelector('.quiz-progress');
    const question = document.querySelector('.quiz-question');
    const options = document.querySelector('.quiz-options');
    const buttons = document.querySelector('.quiz-buttons');
    const results = document.getElementById('quizResults');

    if (header) header.style.display = 'block';
    if (progress) {
        progress.style.display = 'flex';
        const bar = progress.querySelector('.progress-bar');
        const span = progress.querySelector('span');
        if (bar) bar.style.width = '0%';
        if (span) span.textContent = `1 of ${quizQuestions.length}`;
    }
    if (question) question.style.display = 'block';
    if (options) options.innerHTML = '';
    if (buttons) buttons.style.display = 'flex';
    if (results) {
        results.classList.remove('active');
        results.style.display = 'none';
        results.innerHTML = '';
    }

    showQuizQuestion();
}

function showQuizQuestion() {
    const question = quizQuestions[currentQuizQuestion];
    document.querySelector('.quiz-question h3').textContent = question.question;
    
    const optionsContainer = document.querySelector('.quiz-options');
    optionsContainer.innerHTML = question.options.map((option, index) => `
        <button class="quiz-option" onclick="selectQuizAnswer('${option.value}')">
            ${option.text}
        </button>
    `).join('');
    
    document.querySelector('.quiz-progress span').textContent = `${currentQuizQuestion + 1} of ${quizQuestions.length}`;
    document.querySelector('.quiz-progress .progress-bar').style.width = `${((currentQuizQuestion + 1) / quizQuestions.length) * 100}%`;
}

function selectQuizAnswer(answer) {
    quizAnswers.push(answer);
    currentQuizQuestion++;
    
    if (currentQuizQuestion < quizQuestions.length) {
        showQuizQuestion();
    } else {
        showQuizResults();
    }
}

function showQuizResults() {
    // Scoring-based matching using lifestyle, environment, personality, care time
    const answers = new Set(quizAnswers);

    function scorePet(pet) {
        let score = 0;
        // Lifestyle → activity mapping
        if (answers.has('lifestyle_very_active') && pet.activity === 'high') score += 2;
        if (answers.has('lifestyle_moderate') && pet.activity === 'moderate') score += 2;
        if (answers.has('lifestyle_low') && pet.activity === 'low') score += 2;
        if (answers.has('lifestyle_busy') && (pet.type === 'cat' || pet.type === 'other')) score += 1;

        // Environment → size/type hints
        if (answers.has('env_yard') && (pet.size === 'large' || pet.size === 'medium')) score += 2;
        if (answers.has('env_apartment') && (pet.size === 'small' || pet.type === 'cat')) score += 2;
        if (answers.has('env_shared') && (pet.type === 'cat' || pet.size === 'small')) score += 2;
        if (answers.has('env_rural') && pet.activity !== 'low') score += 1;

        // Personality
        if (answers.has('pers_playful') && (pet.activity === 'high' || pet.activity === 'moderate')) score += 2;
        if (answers.has('pers_calm') && pet.activity === 'low') score += 2;
        if (answers.has('pers_independent') && pet.type === 'cat') score += 2;
        if (answers.has('pers_protective') && pet.type === 'dog' && pet.size !== 'small') score += 2;

        // Care preferences → time commitment proxy
        if (answers.has('care_high') && pet.activity !== 'low') score += 1;
        if (answers.has('care_moderate') && pet.activity !== 'high') score += 1;
        if (answers.has('care_low') && (pet.type === 'cat' || pet.activity === 'low')) score += 1;

        return score;
    }

    let scored = pets.map(p => ({ pet: p, score: scorePet(p) }));
    scored.sort((a, b) => b.score - a.score);
    let suggestedPets = scored.filter(s => s.score > 0).slice(0, 6).map(s => s.pet);
    if (suggestedPets.length === 0) suggestedPets = pets.slice(0, 6);
    
    const resultsEl = document.getElementById('quizResults');
    if (!resultsEl) return;
    resultsEl.innerHTML = `
        <h3>Perfect Matches for You!</h3>
        <p>Based on your answers, here are some pets that might be perfect for you:</p>
        <div class="quiz-pets">
            ${suggestedPets.map(pet => `
                <div class="quiz-pet-card" onclick="viewPet(${pet.id})">
                    <img src="${pet.image}" alt="${pet.name}">
                    <h4>${pet.name}</h4>
                    <p>${pet.breed}</p>
                    <div class="pet-badges">
                        <span class="badge">${pet.ageText}</span>
                        <span class="badge">${pet.size}</span>
                    </div>
                </div>
            `).join('')}
        </div>
        <div class="quiz-actions">
            <button class="btn-secondary" onclick="retakeQuiz()">Retake Quiz</button>
            <button class="btn-primary" onclick="closeQuiz(); window.location.href='browse-pets.html'">Browse All Pets</button>
        </div>
    `;
    
    document.querySelector('.quiz-header').style.display = 'none';
    document.querySelector('.quiz-progress').style.display = 'none';
    document.querySelectorAll('.quiz-question').forEach(q => q.style.display = 'none');
    document.querySelector('.quiz-buttons').style.display = 'none';
    resultsEl.classList.add('active');
    resultsEl.style.display = 'block';
}

function retakeQuiz() {
    resetQuiz();
}

function closeQuiz() {
    document.getElementById('quizModal').classList.remove('active');
}

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    initializeFavorites();
    loadPetGallery();
});

// Load pet gallery
function loadPetGallery() {
    const gallery = document.getElementById('petGallery');
    if (!gallery) return;
    
    // Show first 6 pets
    const displayPets = pets.slice(0, 6);
    
    gallery.innerHTML = displayPets.map(pet => `
        <div class="pet-card" data-pet-id="${pet.id}" onclick="viewPet(${pet.id})">
            <img src="${pet.image}" alt="${pet.name}">
            <div class="pet-card-content">
                <h3>${pet.name}</h3>
                <p>${pet.breed}</p>
                <div class="pet-badges">
                    <span class="badge age">${pet.ageText}</span>
                    <span class="badge size">${pet.size}</span>
                    <span class="badge gender">${pet.gender}</span>
                </div>
                <div class="pet-actions">
                    <button class="btn-favorite" onclick="event.stopPropagation(); toggleFavorite(${pet.id})">
                        <i class="far fa-heart"></i>
                    </button>
                    <button class="btn-view" onclick="event.stopPropagation(); openPetModal(${pet.id})">View Details</button>
                    <button class="btn-adopt" onclick="event.stopPropagation(); window.location.href='adoption-form.html?pet=${encodeURIComponent(JSON.stringify(pet))}'">
                        <i class="fas fa-heart"></i>
                        Adopt Me
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Update favorite button states
    const favorites = JSON.parse(localStorage.getItem('favoritePets') || '[]');
    displayPets.forEach(pet => {
        const isFavorited = favorites.find(f => f.id === pet.id);
        updateFavoriteButton(pet.id, !!isFavorited);
    });
}

function startAdoptionFor(petId) {
    const pet = pets.find(p => p.id === petId);
    if (pet) {
        // Redirect to adoption form with petId parameter
        window.location.href = `adoption-form.html?petId=${pet.id}`;
    }
}

function startAdoption() {
    if (currentModalPet) {
        // Redirect to adoption form with the currently open modal pet
        window.location.href = `adoption-form.html?petId=${currentModalPet.id}`;
    }
    closeModal();
}

