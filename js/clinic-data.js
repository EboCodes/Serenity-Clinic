// Serenity Clinic Master Dataset

const PRACTITIONERS = [
    {
        id: "dr-evelyn-reed",
        name: "Dr. Evelyn Reed, MD",
        title: "Holistic Physician & Clinic Founder",
        department: "primary",
        experience: "14+ Years Experience",
        image: "img/evelyn-reed.webp?v=2",
        specialties: ["Integrative Medicine", "Preventative Health", "Chronic Illness Management"],
        bio: "Dedicated to combining evidence-based clinical medicine with holistic wellness strategies for long-term health."
    },
    {
        id: "david-bamidele",
        name: "David Bamidele, RD",
        title: "Registered Clinical Dietitian",
        department: "nutrition",
        experience: "9+ Years Experience",
        image: "img/david-bamidele.webp?v=2",
        specialties: ["Gut Health", "Metabolic Nutrition", "Personalized Meal Planning"],
        bio: "Helping clients transform their health from the inside out through targeted medical nutrition and lifestyle balance."
    },
    {
        id: "sofia-lopez",
        name: "Sofia Lopez, LMHC",
        title: "Licensed Mental Health Counselor",
        department: "mental-health",
        experience: "11+ Years Experience",
        image: "img/sofia-lopez.webp?v=2",
        specialties: ["Cognitive Behavioral Therapy (CBT)", "Mindfulness", "Stress Reduction"],
        bio: "Providing compassionate, confidential therapy to help patients cultivate resilience and emotional well-being."
    },
    {
        id: "james-oconnell",
        name: "James O'Connell, LMT",
        title: "Lead Therapeutic Bodywork Specialist",
        department: "bodywork",
        experience: "12+ Years Experience",
        image: "img/james-oconnell.webp?v=2",
        specialties: ["Deep Tissue Therapy", "Myofascial Release", "Post-Injury Rehabilitation"],
        bio: "Specializing in targeted neuromuscular massage and bodywork to relieve physical pain and restore joint mobility."
    }
];

const CLINIC_SERVICES = [
    {
        id: "integrative-consult",
        title: "Comprehensive Health & Wellness Evaluation",
        category: "primary",
        practitionerId: "dr-evelyn-reed",
        duration: "60 mins",
        price: "$180",
        description: "A deep-dive initial consultation examining medical history, lifestyle factors, and biomarker baseline to build a custom wellness roadmap.",
        benefits: ["Full biomarker assessment", "Custom treatment roadmap", "Prescription & supplement guidance"]
    },
    {
        id: "nutrition-coaching",
        title: "Personalized Medical Nutrition Program",
        category: "nutrition",
        practitionerId: "david-bamidele",
        duration: "45 mins",
        price: "$120",
        description: "Tailored dietary planning focused on gut microbiome health, inflammatory reduction, and sustainable metabolic wellness.",
        benefits: ["Personalized meal plans", "Gut health protocol", "Monthly progress check-ins"]
    },
    {
        id: "mindfulness-cbt",
        title: "Cognitive Behavioral & Stress Therapy Session",
        category: "mental-health",
        practitionerId: "sofia-lopez",
        duration: "50 mins",
        price: "$140",
        description: "One-on-one therapy focused on stress management techniques, emotional balance, anxiety reduction, and CBT tools.",
        benefits: ["Individualized coping strategies", "Mindfulness training", "Confidential session"]
    },
    {
        id: "therapeutic-bodywork",
        title: "Targeted Neuromuscular Bodywork & Rehabilitation",
        category: "bodywork",
        practitionerId: "james-oconnell",
        duration: "60 mins",
        price: "$130",
        description: "Therapeutic deep tissue massage designed to relieve chronic muscle tension, reduce inflammation, and enhance posture.",
        benefits: ["Targeted muscle release", "Enhanced joint mobility", "Postural alignment"]
    }
];

const ACCEPTED_INSURANCE = [
    "Blue Cross Blue Shield",
    "Aetna Healthcare",
    "Cigna Global Health",
    "UnitedHealthcare",
    "Medicare Advantage",
    "Kaiser Permanente",
    "Humana Health",
    "Self-Pay / HSA / FSA Accepted"
];
