document.addEventListener('DOMContentLoaded', () => {
    loadAboutData();
    loadServicesData();
});

// Load About Me Data
function loadAboutData() {
    Papa.parse('about_me.csv', {
        download: true,
        header: true,
        complete: function(results) {
            const data = results.data;
            const aboutData = {};
            
            // Map CSV key-value to an object
            data.forEach(row => {
                if(row.Field && row.Value) {
                    aboutData[row.Field.trim()] = row.Value.trim();
                }
            });

            // Populate DOM
            if(aboutData['Name']) document.getElementById('beautician-name').textContent = aboutData['Name'];
            if(aboutData['Title']) document.getElementById('beautician-title').textContent = aboutData['Title'];
            if(aboutData['About']) document.getElementById('beautician-about').textContent = aboutData['About'];
            if(aboutData['Phone']) {
                document.getElementById('quick-phone').textContent = aboutData['Phone'];
                document.getElementById('contact-phone').textContent = aboutData['Phone'];
            }
            if(aboutData['Address']) {
                document.getElementById('contact-address').textContent = aboutData['Address'];
                document.getElementById('map-address-text').textContent = aboutData['Address'];
            }
            if(aboutData['WorkingHours']) {
                document.getElementById('contact-hours').textContent = aboutData['WorkingHours'];
            }
            if(aboutData['Instagram']) {
                document.getElementById('quick-insta').href = aboutData['Instagram'];
            }
        },
        error: function(err) {
            console.error('Error parsing about_me.csv', err);
        }
    });
}

// Load Services Data
let allServices = [];

function loadServicesData() {
    Papa.parse('services.csv', {
        download: true,
        header: true,
        complete: function(results) {
            allServices = results.data.filter(s => s.Category && s.Service); // filter out empty rows
            setupServiceTabs(allServices);
            renderServices('All'); // render all initially
        },
        error: function(err) {
            console.error('Error parsing services.csv', err);
            document.getElementById('services-list').innerHTML = '<p>Error loading services.</p>';
        }
    });
}

function setupServiceTabs(services) {
    const categories = new Set();
    services.forEach(s => categories.add(s.Category));

    const tabsContainer = document.getElementById('service-tabs');
    tabsContainer.innerHTML = ''; // clear

    // Create 'All' tab
    const allTab = document.createElement('button');
    allTab.className = 'tab-btn active';
    allTab.textContent = 'All';
    allTab.onclick = () => {
        setActiveTab(allTab);
        renderServices('All');
    };
    tabsContainer.appendChild(allTab);

    // Create tabs for categories
    categories.forEach(category => {
        const tab = document.createElement('button');
        tab.className = 'tab-btn';
        tab.textContent = category;
        tab.onclick = () => {
            setActiveTab(tab);
            renderServices(category);
        };
        tabsContainer.appendChild(tab);
    });
}

function setActiveTab(selectedTab) {
    const tabs = document.querySelectorAll('.tab-btn');
    tabs.forEach(t => t.classList.remove('active'));
    selectedTab.classList.add('active');
}

function renderServices(category) {
    const container = document.getElementById('services-list');
    container.innerHTML = ''; // clear

    const filtered = category === 'All' 
        ? allServices 
        : allServices.filter(s => s.Category === category);

    filtered.forEach(service => {
        const card = document.createElement('div');
        card.className = 'service-card';
        
        const imagePath = `assets/images/${service.Category}.png`;

        card.innerHTML = `
            <img src="${imagePath}" alt="${service.Service}" class="service-image" onerror="this.src='assets/images/logo.png'">
            <div class="service-content">
                <div class="service-header">
                    <div class="service-title">${service.Service}</div>
                    <div class="service-price">${service.Price}</div>
                </div>
                <div class="service-duration">⏱ ${service.Duration}</div>
            </div>
        `;
        
        container.appendChild(card);
    });
}

// Navbar scroll effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.style.backgroundColor = 'rgba(254, 250, 224, 0.98)';
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        nav.style.backgroundColor = 'rgba(254, 250, 224, 0.95)';
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    }
});
