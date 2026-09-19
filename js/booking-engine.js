// Appointment Booking Engine for Serenity Clinic

let bookingState = {
    step: 1,
    practitionerId: null,
    serviceId: null,
    date: null,
    timeSlot: null,
    patientName: "",
    patientEmail: "",
    patientPhone: "",
    insurance: ""
};

function openBookingModal(practitionerId = null, serviceId = null) {
    bookingState = {
        step: 1,
        practitionerId: practitionerId || PRACTITIONERS[0].id,
        serviceId: serviceId || CLINIC_SERVICES[0].id,
        date: new Date().toISOString().split('T')[0],
        timeSlot: "Morning (9:00 AM - 12:00 PM)",
        patientName: "",
        patientEmail: "",
        patientPhone: "",
        insurance: ACCEPTED_INSURANCE[0]
    };

    renderBookingWizardStep();
    const modal = document.getElementById('booking-modal');
    if (modal) modal.classList.remove('hidden');
}

function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    if (modal) modal.classList.add('hidden');
}

function goToBookingStep(stepNum) {
    bookingState.step = stepNum;
    renderBookingWizardStep();
}

function renderBookingWizardStep() {
    const stepContainer = document.getElementById('booking-step-content');
    const stepIndicators = document.querySelectorAll('.step-dot');

    if (!stepContainer) return;

    // Update step dots UI
    stepIndicators.forEach((dot, index) => {
        const dotStep = index + 1;
        dot.classList.remove('active', 'completed', 'bg-slate-200', 'text-slate-600');
        if (dotStep === bookingState.step) {
            dot.classList.add('active', 'bg-teal-600', 'text-white');
        } else if (dotStep < bookingState.step) {
            dot.classList.add('completed', 'bg-emerald-600', 'text-white');
        } else {
            dot.classList.add('bg-slate-200', 'text-slate-600');
        }
    });

    if (bookingState.step === 1) {
        // Step 1: Select Practitioner & Service
        stepContainer.innerHTML = `
            <div>
                <h4 class="text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">Step 1 of 3: Select Care Specialist & Service</h4>
                <div class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Practitioner</label>
                        <select id="book-practitioner-select" onchange="bookingState.practitionerId = this.value" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900">
                            ${PRACTITIONERS.map(p => `
                                <option value="${p.id}" ${bookingState.practitionerId === p.id ? 'selected' : ''}>
                                    ${p.name} — ${p.title}
                                </option>
                            `).join('')}
                        </select>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Clinical Service</label>
                        <select id="book-service-select" onchange="bookingState.serviceId = this.value" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900">
                            ${CLINIC_SERVICES.map(s => `
                                <option value="${s.id}" ${bookingState.serviceId === s.id ? 'selected' : ''}>
                                    ${s.title} (${s.duration} - ${s.price})
                                </option>
                            `).join('')}
                        </select>
                    </div>
                </div>

                <div class="mt-8 flex justify-end">
                    <button onclick="goToBookingStep(2)" class="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-md">
                        Continue to Date & Time &rarr;
                    </button>
                </div>
            </div>
        `;
    } else if (bookingState.step === 2) {
        // Step 2: Date & Time Slot
        stepContainer.innerHTML = `
            <div>
                <h4 class="text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">Step 2 of 3: Choose Appointment Schedule</h4>
                <div class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Appointment Date</label>
                        <input type="date" id="book-date-input" value="${bookingState.date}" 
                               onchange="bookingState.date = this.value"
                               class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900">
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Time Slot Window</label>
                        <select id="book-timeslot-select" onchange="bookingState.timeSlot = this.value" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900">
                            <option ${bookingState.timeSlot.includes('Morning') ? 'selected' : ''}>Morning (9:00 AM - 12:00 PM)</option>
                            <option ${bookingState.timeSlot.includes('Afternoon') ? 'selected' : ''}>Afternoon (1:00 PM - 4:00 PM)</option>
                            <option ${bookingState.timeSlot.includes('Evening') ? 'selected' : ''}>Evening (4:00 PM - 6:30 PM)</option>
                        </select>
                    </div>
                </div>

                <div class="mt-8 flex justify-between">
                    <button onclick="goToBookingStep(1)" class="px-5 py-2 text-slate-600 font-bold text-xs uppercase tracking-wider hover:text-slate-900">
                        &larr; Back
                    </button>
                    <button onclick="goToBookingStep(3)" class="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-md">
                        Patient Info &rarr;
                    </button>
                </div>
            </div>
        `;
    } else if (bookingState.step === 3) {
        // Step 3: Patient Info
        stepContainer.innerHTML = `
            <form onsubmit="event.preventDefault(); submitBookingAppointment();">
                <h4 class="text-xs font-bold uppercase tracking-wider text-teal-700 mb-2">Step 3 of 3: Patient Information</h4>
                <div class="space-y-4">
                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Full Name</label>
                        <input type="text" required placeholder="Jane Doe" 
                               oninput="bookingState.patientName = this.value"
                               class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900">
                    </div>

                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Email</label>
                            <input type="email" required placeholder="jane@example.com" 
                                   oninput="bookingState.patientEmail = this.value"
                                   class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900">
                        </div>
                        <div>
                            <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Phone</label>
                            <input type="tel" required placeholder="(555) 000-0000" 
                                   oninput="bookingState.patientPhone = this.value"
                                   class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900">
                        </div>
                    </div>

                    <div>
                        <label class="block text-xs font-bold text-slate-700 uppercase mb-1">Health Insurance Provider</label>
                        <select onchange="bookingState.insurance = this.value" class="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900">
                            ${ACCEPTED_INSURANCE.map(i => `<option>${i}</option>`).join('')}
                        </select>
                    </div>
                </div>

                <div class="mt-8 flex justify-between">
                    <button type="button" onclick="goToBookingStep(2)" class="px-5 py-2 text-slate-600 font-bold text-xs uppercase tracking-wider hover:text-slate-900">
                        &larr; Back
                    </button>
                    <button type="submit" class="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-md">
                        Confirm Appointment
                    </button>
                </div>
            </form>
        `;
    } else if (bookingState.step === 4) {
        // Step 4: Confirmation Receipt
        const practitioner = PRACTITIONERS.find(p => p.id === bookingState.practitionerId);
        const service = CLINIC_SERVICES.find(s => s.id === bookingState.serviceId);

        stepContainer.innerHTML = `
            <div class="text-center py-6">
                <div class="h-16 w-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-4">
                    <i class="fa-solid fa-calendar-check"></i>
                </div>
                <h3 class="text-2xl font-bold text-slate-900 mb-1">Appointment Confirmed!</h3>
                <p class="text-xs text-slate-500 mb-6">A confirmation email has been sent to ${bookingState.patientEmail}.</p>

                <div class="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-left space-y-3 mb-6">
                    <div class="flex justify-between border-b pb-2 text-xs">
                        <span class="text-slate-500">Patient:</span>
                        <strong class="text-slate-900">${bookingState.patientName}</strong>
                    </div>
                    <div class="flex justify-between border-b pb-2 text-xs">
                        <span class="text-slate-500">Practitioner:</span>
                        <strong class="text-slate-900">${practitioner?.name || ''}</strong>
                    </div>
                    <div class="flex justify-between border-b pb-2 text-xs">
                        <span class="text-slate-500">Service:</span>
                        <strong class="text-slate-900">${service?.title || ''}</strong>
                    </div>
                    <div class="flex justify-between border-b pb-2 text-xs">
                        <span class="text-slate-500">Date & Window:</span>
                        <strong class="text-slate-900">${bookingState.date} (${bookingState.timeSlot})</strong>
                    </div>
                </div>

                <button onclick="closeBookingModal()" class="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition">
                    Done
                </button>
            </div>
        `;
    }
}

function submitBookingAppointment() {
    bookingState.step = 4;
    renderBookingWizardStep();
}
