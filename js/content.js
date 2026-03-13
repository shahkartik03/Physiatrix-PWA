// Website Content Configuration
// All static text content is centralized here for easy maintenance

const siteContent = {
    // Site Information
    site: {
        name: "Physiatrix Physiotherapy",
        title: "Physiatrix Physiotherapy Dr.Sangna Sheth (MPT, MIAP)",
        phone: "083696 68284",
        phoneFormatted: "08369668284",
        whatsapp: "+918369668284",
        address: "Shop no 401, 4th floor, Lodha Signet A, Kolshet, Thane West",
        email: "contact@physiatrix.com",
        socialLinks: {
            whatsapp: "https://wa.me/+918369668284",
            instagram: "https://www.instagram.com/physiatrixphysiotherapyclinic/",
            googleMaps: "https://www.google.com/maps/place/Physiatrix+Physiotherapy+Dr.Sangna+Sheth+(MPT,+MIAP)"
        }
    },

    // Hero Section
    hero: {
        label: "EXPERT CARE",
        title: {
            main: "Your Journey to ",
            highlight: "Pain-Free Living",
            end: " Starts Here"
        },
        description: "Experience compassionate, professional physiotherapy care from Dr. Sangna Sheth (MPT, MIAP) and her expert team at Thane's trusted physiotherapy clinic.",
        image: "images/dr-sangna.jpg"
    },

    // About Section
    about: {
        label: "ABOUT PHYSIATRIX",
        title: {
            main: "Trusted ",
            highlight: "Physiotherapy Care",
            end: " in Thane"
        },
        paragraphs: [
            "Welcome to Physiatrix Physiotherapy Clinic, founded and led by <strong>Dr. Sangna Sheth (MPT, MIAP)</strong>. We are Thane's premier physiotherapy clinic, committed to providing evidence-based, patient-centered care that helps you achieve lasting pain relief and improved quality of life.",
            "With <strong>10+ years of professional experience</strong> and a <strong>5-star rating with 100s of positive reviews</strong>, our clinic has become the trusted choice for individuals seeking expert physiotherapy treatment in Thane West.",
            "As a <strong>proud LGBTQ+ friendly clinic</strong>, we provide compassionate, inclusive care to all. Our team of specialized physiotherapists including <strong>Dr. Nisarg, Dr. Chetana, and Dr. Garima</strong> work alongside Dr. Sangna to deliver exceptional treatment outcomes."
        ],
        mission: {
            title: "Our Mission",
            text: "To empower our patients to live pain-free, active lives through personalized physiotherapy treatments, advanced techniques, and compassionate care. We believe in treating the root cause, not just the symptoms."
        },
        image: "images/about-clinic.jpg",
        stats: [
            { value: "500+", label: "Happy Patients" },
            { value: "10+", label: "Years in Profession" },
            { value: "5.0", label: "Star Rating" },
            { value: "4+", label: "Expert Doctors" }
        ]
    },

    // Doctors Section
    doctors: {
        label: "OUR EXPERT TEAM",
        title: {
            main: "Meet Your ",
            highlight: "Dedicated",
            end: " Physiotherapists"
        },
        description: "Our team of highly qualified and experienced physiotherapists is committed to providing you with personalized care and exceptional results.",
        team: [
            {
                name: "Dr. Sangna Sheth",
                qualification: "MPT, MIAP",
                specialty: "Founder & Lead Physiotherapist",
                description: "With over 10+ years of experience, Dr. Sangna specializes in orthopedic rehabilitation, sports injuries, and pain management. She is dedicated to providing evidence-based treatment plans tailored to each patient.",
                image: "images/dr-sangna.jpg"
            },
            {
                name: "Dr. Nisarg",
                qualification: "MPT",
                specialty: "Sports Physiotherapist",
                description: "Expert in sports injury rehabilitation and performance optimization. Dr. Nisarg works with athletes and active individuals to restore function and prevent future injuries.",
                image: "images/dr-nisarg.jpg"
            },
            {
                name: "Dr. Shital",
                qualification: "MPT",
                specialty: "Neuro Physiotherapist",
                description: "Specialized in neurological rehabilitation, Dr. Chetana helps patients with stroke, spinal cord injuries, and other neurological conditions regain independence and mobility.",
                image: "images/dr-shital.jpg"
            },
            {
                name: "Dr. Garima",
                qualification: "MPT",
                specialty: "Musculoskeletal Specialist",
                description: "Focused on treating chronic pain, postural issues, and musculoskeletal disorders. Dr. Garima uses advanced manual therapy techniques for optimal recovery.",
                image: "images/dr-garima.jpg"
            }
        ]
    },

    // Services Section
    services: {
        label: "PHYSICAL THERAPY",
        title: {
            main: "Complete Physiotherapy ",
            highlight: "Care For Effective",
            end: " Pain Relief"
        },
        list: [
            {
                image: "images/post-operative.jpg",
                title: "Post-Operative Recovery",
                subtitle: "Specialized Care",
                description: "Specialized rehabilitation programs to help you recover faster after surgery with personalized care plans."
            },
            {
                image: "images/sports-injury.jpg",
                title: "Sports Injury Treatment",
                subtitle: "Athletic Recovery",
                description: "Expert care for athletes dealing with sprains, strains, fractures, and performance-related injuries."
            },
            {
                image: "images/orthopedic.jpg",
                title: "Orthopedic Rehabilitation",
                subtitle: "Joint Pain Relief",
                description: "Comprehensive treatment for joint pain, arthritis, back pain, and other musculoskeletal conditions."
            },
            {
                image: "images/neurological.jpg",
                title: "Neurological Rehabilitation",
                subtitle: "Neural Recovery",
                description: "Helping patients with stroke, Parkinson's, multiple sclerosis, and other neurological conditions."
            },
            {
                image: "images/manual-therapy.jpg",
                title: "Manual Therapy",
                subtitle: "Hands-On Treatment",
                description: "Hands-on treatment techniques including massage, joint mobilization, and soft tissue manipulation."
            },
            {
                image: "images/exercise-therapy.jpg",
                title: "Exercise Prescription",
                subtitle: "Customized Programs",
                description: "Customized therapeutic exercise programs designed to improve strength, flexibility, and function."
            }
        ]
    },

    // Process Section
    process: {
        label: "QUALITY REHAB SERVICES",
        title: {
            main: "Empowering Your ",
            highlight: "Steps Toward",
            end: " Wellness"
        },
        steps: [
            {
                number: "01",
                icon: "fa-calendar-check",
                title: "Book Appointment",
                description: "Schedule your consultation via WhatsApp, call, or our online booking system."
            },
            {
                number: "02",
                icon: "fa-user-md",
                title: "Initial Assessment",
                description: "Comprehensive evaluation of your condition, medical history, and functional abilities."
            },
            {
                number: "03",
                icon: "fa-clipboard-list",
                title: "Treatment Plan",
                description: "Personalized treatment strategy designed specifically for your recovery goals."
            },
            {
                number: "04",
                icon: "fa-hand-holding-heart",
                title: "Begin Recovery",
                description: "Start your journey to pain-free living with expert guidance and ongoing support."
            }
        ]
    },

    // Testimonials Section
    testimonials: {
        label: "PATIENT REVIEWS",
        title: {
            main: "What Our ",
            highlight: "Patients",
            end: " Say"
        },
        description: "Real experiences from patients we've helped recover and regain their quality of life."
    },

    // Pricing Section
    pricing: {
        label: "VALUE PLANS",
        title: {
            main: "Affordable ",
            highlight: "Pricing",
            end: " Packages"
        },
        description: "Choose the plan that fits your recovery needs"
    },

    // FAQ Section
    faq: {
        label: "HAVE QUESTIONS?",
        title: {
            main: "Frequently ",
            highlight: "Asked",
            end: " Questions"
        },
        description: "Find answers to common questions about our physiotherapy services, appointments, and treatments.",
        questions: [
            {
                question: "What conditions do you treat?",
                answer: "We treat a wide range of conditions including back pain, neck pain, sports injuries, post-surgical rehabilitation, arthritis, stroke recovery, neurological conditions, and workplace injuries. Our team is equipped to handle both acute and chronic conditions."
            },
            {
                question: "Do I need a doctor's referral?",
                answer: "No, you don't need a doctor's referral to visit us. You can book an appointment directly with our clinic. However, if you have one, please bring it along with any relevant medical reports for a comprehensive assessment."
            },
            {
                question: "How long is each session?",
                answer: "A typical physiotherapy session lasts 45-60 minutes, depending on your treatment plan. Your first consultation may take longer as it includes a detailed assessment and treatment planning."
            },
            {
                question: "How many sessions will I need?",
                answer: "The number of sessions varies based on your condition, severity, and response to treatment. After your initial assessment, we'll provide you with a personalized treatment plan outlining the expected duration and frequency of sessions."
            },
            {
                question: "Do you accept insurance?",
                answer: "Yes, we accept most major insurance plans. We can provide you with all necessary documentation for insurance claims. Please check with your insurance provider about physiotherapy coverage details."
            },
            {
                question: "What should I wear to my appointment?",
                answer: "Please wear comfortable, loose-fitting clothing that allows easy access to the area being treated. For lower body treatments, shorts are recommended. For upper body, a tank top or loose t-shirt works well."
            },
            {
                question: "Can I walk in without an appointment?",
                answer: "While we prefer scheduled appointments to ensure you receive dedicated time with our physiotherapists, we do accommodate walk-ins based on availability. We recommend calling ahead to check."
            },
            {
                question: "Do you provide home visit services?",
                answer: "Yes, we offer home visit physiotherapy services for patients who are unable to visit our clinic due to mobility issues or other constraints. Please contact us to discuss availability and pricing for home visits."
            }
        ]
    },

    // Contact Section
    contact: {
        title: "Get in Touch",
        description: "Have questions or ready to start your recovery journey? Contact us today.",
        info: {
            phone: {
                icon: "fa-phone",
                title: "Phone",
                value: "083696 68284",
                link: "tel:08369668284"
            },
            whatsapp: {
                icon: "fa-whatsapp",
                title: "WhatsApp",
                value: "083696 68284",
                link: "https://wa.me/+918369668284"
            },
            address: {
                icon: "fa-map-marker-alt",
                title: "Address",
                value: "Shop no 401, 4th floor, Lodha Signet A, Kolshet, Thane West, Mumbai 400607",
                link: "https://www.google.com/maps/place/Physiatrix+Physiotherapy+Dr.Sangna+Sheth+(MPT,+MIAP)"
            },
            hours: {
                icon: "fa-clock",
                title: "Hours",
                value: "Mon-Sat: 9:00 AM - 8:00 PM<br>Sunday: By Appointment"
            }
        }
    },

    // Footer
    footer: {
        description: "Expert physiotherapy care by Dr. Sangna Sheth (MPT, MIAP) and team with 10+ years experience. Rated 5.0 stars with 100s of reviews. LGBTQ+ friendly clinic in Thane.",
        quickLinks: [
            { text: "Home", href: "#home" },
            { text: "About Us", href: "#about" },
            { text: "Our Team", href: "#team" },
            { text: "Services", href: "#services" },
            { text: "FAQs", href: "#faq" },
            { text: "Contact", href: "#contact" }
        ],
        copyright: "© 2024 Physiatrix Physiotherapy. All rights reserved."
    }
};
