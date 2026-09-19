// Interactive Wellness Assessment Quiz for Serenity Clinic

let quizAnswers = {
    goal: "primary",
    frequency: "daily",
    preference: "integrative"
};

function submitWellnessQuiz() {
    const goalEl = document.getElementById('quiz-goal');
    const freqEl = document.getElementById('quiz-freq');
    const prefEl = document.getElementById('quiz-pref');

    if (goalEl) quizAnswers.goal = goalEl.value;
    if (freqEl) quizAnswers.frequency = freqEl.value;
    if (prefEl) quizAnswers.preference = prefEl.value;

    let matchedPractitionerId = "dr-evelyn-reed";
    let matchedServiceId = "integrative-consult";

    if (quizAnswers.goal === "nutrition" || quizAnswers.preference === "nutrition") {
        matchedPractitionerId = "david-bamidele";
        matchedServiceId = "nutrition-coaching";
    } else if (quizAnswers.goal === "stress" || quizAnswers.preference === "mental") {
        matchedPractitionerId = "sofia-lopez";
        matchedServiceId = "mindfulness-cbt";
    } else if (quizAnswers.goal === "pain" || quizAnswers.preference === "bodywork") {
        matchedPractitionerId = "james-oconnell";
        matchedServiceId = "therapeutic-bodywork";
    }

    const p = PRACTITIONERS.find(prac => prac.id === matchedPractitionerId);
    const s = CLINIC_SERVICES.find(serv => serv.id === matchedServiceId);

    const resultBox = document.getElementById('quiz-result-box');
    if (!resultBox) return;

    resultBox.innerHTML = `
        <div class="bg-white p-6 sm:p-8 rounded-3xl border border-teal-200 shadow-xl text-left mt-8">
            <div class="flex items-center space-x-2 text-teal-700 font-bold text-xs uppercase tracking-wider mb-2">
                <i class="fa-solid fa-wand-magic-sparkles"></i>
                <span>Your Personalized Wellness Match</span>
            </div>
            <h4 class="text-2xl font-bold text-slate-900 mb-2">${s?.title || ''}</h4>
            <p class="text-sm text-slate-600 mb-6">${s?.description || ''}</p>

            <div class="flex items-center space-x-4 p-4 bg-slate-50 rounded-2xl border border-slate-200 mb-6">
                <img src="${p?.image || ''}" class="h-14 w-14 rounded-full object-cover border-2 border-teal-600">
                <div>
                    <h5 class="font-bold text-slate-900 text-sm">${p?.name || ''}</h5>
                    <p class="text-xs text-teal-600 font-semibold">${p?.title || ''}</p>
                </div>
            </div>

            <button onclick="openBookingModal('${p?.id}', '${s?.id}')" class="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition shadow-md">
                Schedule This Session (${s?.price})
            </button>
        </div>
    `;

    resultBox.classList.remove('hidden');
}
