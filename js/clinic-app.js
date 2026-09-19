// Main Application Controller for Serenity Clinic

let activeDepartment = 'all';

document.addEventListener('DOMContentLoaded', () => {
    initClinicApp();
});

function initClinicApp() {
    renderPractitionersGrid();
    renderServicesGrid();

    // Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    // Contact form listener
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Thank you for contacting Serenity Wellness Clinic! A member of our team will reach out to you within 24 hours.");
            contactForm.reset();
        });
    }
}

// Department Filter Switcher
function filterDepartment(dept) {
    activeDepartment = dept;

    const tabs = document.querySelectorAll('.department-tab');
    tabs.forEach(tab => {
        if (tab.dataset.dept === dept) {
            tab.classList.add('bg-teal-600', 'text-white', 'shadow-md');
            tab.classList.remove('bg-white', 'text-slate-700', 'hover:bg-slate-100');
        } else {
            tab.classList.remove('bg-teal-600', 'text-white', 'shadow-md');
            tab.classList.add('bg-white', 'text-slate-700', 'hover:bg-slate-100');
        }
    });

    renderServicesGrid();
}

// Render Services Grid
function renderServicesGrid() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;

    let services = CLINIC_SERVICES;
    if (activeDepartment !== 'all') {
        services = services.filter(s => s.category === activeDepartment);
    }

    grid.innerHTML = services.map(service => {
        const practitioner = PRACTITIONERS.find(p => p.id === service.practitionerId);
        return `
            <div class="clinic-card bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
                <div>
                    <div class="flex justify-between items-start mb-3">
                        <span class="text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-100">
                            ${service.category.replace('-', ' ')}
                        </span>
                        <span class="text-lg font-black text-slate-900">${service.price}</span>
                    </div>

                    <h4 class="text-xl font-bold text-slate-900 mb-2">${service.title}</h4>
                    <p class="text-xs font-semibold text-teal-600 mb-3"><i class="fa-regular fa-clock mr-1"></i> ${service.duration}</p>
                    <p class="text-sm text-slate-600 mb-4 leading-relaxed">${service.description}</p>

                    <div class="space-y-1.5 mb-6">
                        ${service.benefits.map(b => `
                            <div class="flex items-center text-xs text-slate-700">
                                <i class="fa-solid fa-check text-teal-600 mr-2"></i>
                                <span>${b}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div class="flex items-center space-x-2">
                        <img src="${practitioner?.image || ''}" class="h-8 w-8 rounded-full object-cover border border-teal-600">
                        <span class="text-xs font-bold text-slate-800">${practitioner?.name.split(',')[0] || ''}</span>
                    </div>
                    <button onclick="openBookingModal('${practitioner?.id}', '${service.id}')" 
                            class="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-sm">
                        Book Now
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Render Practitioners Grid
function renderPractitionersGrid() {
    const grid = document.getElementById('practitioners-grid');
    if (!grid) return;

    grid.innerHTML = PRACTITIONERS.map(p => `
        <div class="clinic-card bg-white p-6 rounded-3xl border border-slate-200 text-center shadow-sm flex flex-col justify-between">
            <div>
                <img src="${p.image}" onerror="this.onerror=null; this.src='https://placehold.co/200x200/0f766e/ffffff?text=${encodeURIComponent(p.name)}';" 
                     alt="${p.name}" 
                     class="h-28 w-28 rounded-full object-cover border-4 border-teal-100 mx-auto mb-4">
                
                <h4 class="text-lg font-bold text-slate-900">${p.name}</h4>
                <p class="text-xs font-bold text-teal-600 mb-1">${p.title}</p>
                <p class="text-[11px] text-slate-400 mb-3">${p.experience}</p>
                <p class="text-xs text-slate-600 leading-relaxed mb-4">${p.bio}</p>

                <div class="flex flex-wrap gap-1 justify-center mb-6">
                    ${p.specialties.map(s => `<span class="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full">${s}</span>`).join('')}
                </div>
            </div>

            <button onclick="openBookingModal('${p.id}')" class="w-full py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-sm">
                Book Consultation
            </button>
        </div>
    `).join('');
}

// Global Exports
window.filterDepartment = filterDepartment;
