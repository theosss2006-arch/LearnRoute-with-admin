// Career Guidance Questionnaire - Advanced India-Focused System

// ============================================
// SESSION PERSISTENCE & REDIRECT LOGIC
// ============================================

// Check if user is logged in and has completed questionnaire
function checkSessionAndRedirect() {
    const token = localStorage.getItem('token');
    const selectedCareer = localStorage.getItem('selectedCareer');
    const questionsAnswered = localStorage.getItem('questionsAnswered');
    
    // If not logged in, redirect to login
    if (!token) {
        window.location.href = 'index.html';
        return;
    }
    
    // If already completed questionnaire, redirect to dashboard with saved data
    if (selectedCareer && questionsAnswered) {
        console.log('User already completed questionnaire, redirecting to dashboard');
        window.location.href = 'career-dashboard.html';
        return;
    }
}

// Check on page load
window.addEventListener('DOMContentLoaded', function() {
    checkSessionAndRedirect();
});

function syncCurrentUserData(patch) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (!currentUser || !Array.isArray(users) || users.length === 0) return;

    const userIndex = users.findIndex((user) =>
        (currentUser.id && user.id === currentUser.id) || (currentUser.email && user.email === currentUser.email)
    );

    if (userIndex === -1) return;

    users[userIndex] = { ...users[userIndex], ...patch };
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('userData', JSON.stringify(users[userIndex]));
}

// ============================================
// COMPREHENSIVE CAREER DATABASE
// ============================================

const careerDatabase = {
    // Government Jobs & Competitive Exams
    'upsc': {
        title: 'UPSC (IAS, IPS, IFS)',
        field: 'Government',
        category: 'Government Jobs & Exams',
        description: 'Union Public Service Commission - Highly prestigious government positions with excellent job security and power to influence policy.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency', 'Communication Skills'],
        exams: ['UPSC Civil Services Exam'],
        roadmap: ['Beginner: Basic GK and Current Affairs', 'Intermediate: NCERT Study & Coaching', 'Advanced: Mock Tests & Interview Prep']
    },
    'tnpsc': {
        title: 'TNPSC / State Public Service Commission',
        field: 'Government',
        category: 'Government Jobs & Exams',
        description: 'State-level competitive exams offering secure government jobs in administration, police, and various services.',
        skills: ['Discipline & Consistency', 'Analytical Skills', 'Communication Skills'],
        exams: ['State PSC Exam', 'State Group 1-4 Exams'],
        roadmap: ['Beginner: State-specific Knowledge', 'Intermediate: Subject Preparation', 'Advanced: Practice Tests']
    },
    'ssc': {
        title: 'SSC (CGL, CHSL, MTS)',
        field: 'Government',
        category: 'Government Jobs & Exams',
        description: 'Staff Selection Commission exams for clerical and central government positions - highly popular and accessible.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency'],
        exams: ['SSC CGL', 'SSC CHSL', 'SSC MTS'],
        roadmap: ['Beginner: Quantitative Aptitude & English', 'Intermediate: All Subjects Mastery', 'Advanced: Speed & Accuracy Training']
    },
    'banking': {
        title: 'Banking Exams (IBPS, SBI PO/Clerk)',
        field: 'Government',
        category: 'Government Jobs & Exams',
        description: 'Highly sought banking sector jobs with strong financial packages and career growth in banking institutions.',
        skills: ['Analytical Skills', 'Discipline & Consistency', 'Communication Skills'],
        exams: ['SBI PO', 'SBI Clerk', 'IBPS PO', 'IBPS Clerk'],
        roadmap: ['Beginner: Banking Fundamentals', 'Intermediate: Financial & Numerical Skills', 'Advanced: Interview Preparation']
    },
    'railway': {
        title: 'Railway Recruitment Board (RRB)',
        field: 'Government',
        category: 'Government Jobs & Exams',
        description: 'Indian Railways recruitment for various positions - large-scale recruitment with guaranteed government job security.',
        skills: ['Logical Thinking', 'Discipline & Consistency'],
        exams: ['RRB NTPC', 'RRB Group D', 'RRB JE'],
        roadmap: ['Beginner: Railway Exam Pattern', 'Intermediate: Technical Knowledge', 'Advanced: Speed Practice']
    },
    'defence': {
        title: 'Defence Services (Army, Navy, Air Force)',
        field: 'Government',
        category: 'Government Jobs & Exams',
        description: 'National defense through military services - premium prestige, excellent benefits, and patriotic service opportunity.',
        skills: ['Leadership Qualities', 'Discipline & Consistency', 'Logical Thinking'],
        exams: ['UPSC CDS', 'NDA', 'AFCAT', 'SSB Interview'],
        roadmap: ['Beginner: Physical Fitness & GK', 'Intermediate: Written Exam Prep', 'Advanced: SSB Interview Training']
    },
    'teaching-exam': {
        title: 'Teaching Exams (TET, NET, GATE)',
        field: 'Teaching & Research',
        category: 'Teaching & Research',
        description: 'Teacher eligibility and academic excellence exams - pathways to teaching careers in schools and higher education.',
        skills: ['Communication Skills', 'Discipline & Consistency', 'Analytical Skills'],
        exams: ['State TET', 'CTET', 'NET', 'GATE'],
        roadmap: ['Beginner: Subject Mastery', 'Intermediate: Exam-Specific Training', 'Advanced: Classroom Technique Training']
    },

    // Technology & IT Careers
    'software-developer': {
        title: 'Software Developer',
        field: 'Technology',
        category: 'Technology & IT Careers',
        description: 'Design and develop software applications - high demand, competitive salaries, continuous learning environment.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency'],
        exams: ['None - Skill-Based'],
        roadmap: ['Beginner: Programming Fundamentals (Java/Python)', 'Intermediate: Data Structures & Algorithms', 'Advanced: Full Stack Development & System Design']
    },
    'web-developer': {
        title: 'Web Developer',
        field: 'Technology',
        category: 'Technology & IT Careers',
        description: 'Build responsive websites and web applications - creative + technical, strong job market, remote work opportunities.',
        skills: ['Logical Thinking', 'Creativity', 'Communication Skills'],
        exams: ['None - Portfolio-Based'],
        roadmap: ['Beginner: HTML, CSS, JavaScript', 'Intermediate: React/Vue/Angular', 'Advanced: Backend Integration & Deployment']
    },
    'mobile-developer': {
        title: 'Mobile App Developer',
        field: 'Technology',
        category: 'Technology & IT Careers',
        description: 'Develop iOS and Android applications - growing market, innovative products, flexibility in work.',
        skills: ['Logical Thinking', 'Creativity', 'Analytical Skills'],
        exams: ['None - Portfolio-Based'],
        roadmap: ['Beginner: Mobile App Basics (Swift/Kotlin)', 'Intermediate: UI/UX Design for Mobile', 'Advanced: App Publishing & Monetization']
    },
    'data-scientist': {
        title: 'Data Scientist',
        field: 'Technology',
        category: 'Technology & IT Careers',
        description: 'Extract insights from data using ML/AI - highly paid, cutting-edge technology, diverse industry applications.',
        skills: ['Analytical Skills', 'Logical Thinking', 'Discipline & Consistency'],
        exams: ['None - Certification-Based'],
        roadmap: ['Beginner: Statistics & Python', 'Intermediate: Machine Learning Libraries', 'Advanced: Deep Learning & Big Data']
    },
    'cybersecurity': {
        title: 'Cyber Security Analyst',
        field: 'Technology',
        category: 'Technology & IT Careers',
        description: 'Protect systems from cyber threats - critical importance, premium compensation, continuous challenges.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency'],
        exams: ['CEH', 'CompTIA Security+', 'CISSP'],
        roadmap: ['Beginner: Network & System Fundamentals', 'Intermediate: Security Protocols & Tools', 'Advanced: Ethical Hacking & Threat Analysis']
    },
    'ai-ml-engineer': {
        title: 'AI / Machine Learning Engineer',
        field: 'Technology',
        category: 'Technology & IT Careers',
        description: 'Build intelligent systems with AI/ML - future-focused, innovative, highest salaries in tech.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency'],
        exams: ['Google Cloud Certification', 'AWS ML Certification'],
        roadmap: ['Beginner: Python & Math for ML', 'Intermediate: ML Algorithms & TensorFlow', 'Advanced: Deep Learning & NLP']
    },
    'cloud-engineer': {
        title: 'Cloud Engineer',
        field: 'Technology',
        category: 'Technology & IT Careers',
        description: 'Manage cloud infrastructure (AWS, Azure, GCP) - in-demand, high-paying, remote-friendly positions.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency'],
        exams: ['AWS Certified Solutions Architect', 'Azure Administrator Certified', 'Google Cloud Certified'],
        roadmap: ['Beginner: Cloud Fundamentals', 'Intermediate: Cloud Platform Mastery', 'Advanced: Cloud Architecture & Security']
    },

    // Teaching & Research Careers
    'school-teacher': {
        title: 'School Teacher',
        field: 'Teaching & Research',
        category: 'Teaching & Research',
        description: 'Shape young minds in schools - secure government/private jobs, summers off, impactful work with youth.',
        skills: ['Communication Skills', 'Leadership Qualities', 'Discipline & Consistency'],
        exams: ['State TET', 'CTET'],
        roadmap: ['Beginner: Teacher Training Program', 'Intermediate: Subject Specialization', 'Advanced: Classroom Management Techniques']
    },
    'college-lecturer': {
        title: 'College Lecturer / Professor',
        field: 'Teaching & Research',
        category: 'Teaching & Research',
        description: 'Teach at higher education level with research opportunities - intellectual growth, decent salary, respectable position.',
        skills: ['Communication Skills', 'Analytical Skills', 'Leadership Qualities'],
        exams: ['NET', 'GATE', 'PhD Entrance'],
        roadmap: ['Beginner: Post-Graduation in Subject', 'Intermediate: NET Preparation', 'Advanced: PhD & Research Publication']
    },
    'academic-researcher': {
        title: 'Academic Researcher',
        field: 'Teaching & Research',
        category: 'Teaching & Research',
        description: 'Conduct research in universities/institutes - contribute to knowledge, publications, academic prestige.',
        skills: ['Analytical Skills', 'Discipline & Consistency', 'Logical Thinking'],
        exams: ['PhD Entrance', 'Research Fellowship'],
        roadmap: ['Beginner: M.Tech/M.Sc with Research Component', 'Intermediate: Research Mentorship', 'Advanced: Independent Research Projects']
    },
    'online-educator': {
        title: 'Online Educator / Course Creator',
        field: 'Teaching & Research',
        category: 'Teaching & Research',
        description: 'Create and teach online courses - flexible schedule, global reach, passive income potential.',
        skills: ['Communication Skills', 'Creativity', 'Discipline & Consistency'],
        exams: ['None - Portfolio-Based'],
        roadmap: ['Beginner: Course Platform Knowledge (Udemy/Coursera)', 'Intermediate: Content Creation Skills', 'Advanced: Marketing & Student Engagement']
    },

    // Business & Management Careers
    'business-analyst': {
        title: 'Business Analyst',
        field: 'Business',
        category: 'Business & Management',
        description: 'Bridge business and technology - analyze processes, recommend improvements - good salary, problem-solving role.',
        skills: ['Analytical Skills', 'Communication Skills', 'Leadership Qualities'],
        exams: ['None - Experience-Based'],
        roadmap: ['Beginner: Business Fundamentals & Excel', 'Intermediate: Business Analysis Tools (JIRA, Tableau)', 'Advanced: Strategic Planning']
    },
    'mba-professional': {
        title: 'MBA Professional / Manager',
        field: 'Business',
        category: 'Business & Management',
        description: 'Management positions in various industries - leadership, strategic decisions, highest career growth potential.',
        skills: ['Leadership Qualities', 'Communication Skills', 'Analytical Skills'],
        exams: ['CAT', 'XAT', 'GMAT', 'SNAP'],
        roadmap: ['Beginner: Work Experience (2-3 years)', 'Intermediate: MBA Program (2 years)', 'Advanced: Leadership Roles']
    },
    'hr-manager': {
        title: 'HR Manager',
        field: 'Business',
        category: 'Business & Management',
        description: 'Manage human resources - recruiting, training, employee relations - people-focused, growing field.',
        skills: ['Communication Skills', 'Leadership Qualities', 'Discipline & Consistency'],
        exams: ['SHRM Certification', 'HR Management Certifications'],
        roadmap: ['Beginner: HR Basics & Employee Relations', 'Intermediate: Recruitment & Training', 'Advanced: Strategic HR Management']
    },
    'marketing-manager': {
        title: 'Marketing Manager',
        field: 'Business',
        category: 'Business & Management',
        description: 'Plan and execute marketing strategies - creative + analytical, fast-paced, performance-driven.',
        skills: ['Communication Skills', 'Creativity', 'Analytical Skills'],
        exams: ['PGDM Marketing Certification'],
        roadmap: ['Beginner: Digital Marketing Basics', 'Intermediate: Marketing Analytics & Tools', 'Advanced: Campaign Strategy & Branding']
    },
    'entrepreneur': {
        title: 'Entrepreneur / Startup Founder',
        field: 'Business',
        category: 'Business & Management',
        description: 'Start your own business/startup - unlimited potential, control your destiny, innovation-driven.',
        skills: ['Leadership Qualities', 'Creativity', 'Discipline & Consistency'],
        exams: ['None - Execution-Based'],
        roadmap: ['Beginner: Business Plan & Market Research', 'Intermediate: Startup Setup & Fundraising', 'Advanced: Growth & Scaling']
    },

    // Creative & Design Careers
    'ui-ux-designer': {
        title: 'UI/UX Designer',
        field: 'Creative',
        category: 'Creative & Design',
        description: 'Design user interfaces and experiences - creative + technical, high demand, good salaries.',
        skills: ['Creativity', 'Logical Thinking', 'Communication Skills'],
        exams: ['None - Portfolio-Based'],
        roadmap: ['Beginner: Design Fundamentals & Tools (Figma/Adobe XD)', 'Intermediate: UX Research & Wireframing', 'Advanced: Prototyping & User Testing']
    },
    'graphic-designer': {
        title: 'Graphic Designer',
        field: 'Creative',
        category: 'Creative & Design',
        description: 'Create visual content for branding and marketing - artistic expression, creative freedom, growing demand.',
        skills: ['Creativity', 'Communication Skills', 'Discipline & Consistency'],
        exams: ['None - Portfolio-Based'],
        roadmap: ['Beginner: Design Principles & Adobe Suite', 'Intermediate: Brand Design & Marketing', 'Advanced: Motion Graphics & 3D Design']
    },
    'animator': {
        title: 'Animator / Motion Graphics Artist',
        field: 'Creative',
        category: 'Creative & Design',
        description: 'Create animations for films, games, advertising - highly creative, growing animation industry in India.',
        skills: ['Creativity', 'Discipline & Consistency', 'Logical Thinking'],
        exams: ['None - Portfolio-Based'],
        roadmap: ['Beginner: Animation Basics & Software (Blender/Maya)', 'Intermediate: Character Animation', 'Advanced: VFX & Film Production']
    },
    'content-creator': {
        title: 'Content Creator / Influencer',
        field: 'Creative',
        category: 'Creative & Design',
        description: 'Create content for social media - flexible, income from multiple sources, growing as career path.',
        skills: ['Creativity', 'Communication Skills', 'Leadership Qualities'],
        exams: ['None - Audience-Based'],
        roadmap: ['Beginner: Platform Selection & Content Strategy', 'Intermediate: Content Creation Consistency', 'Advanced: Monetization & Sponsorships']
    },
    'digital-marketer': {
        title: 'Digital Marketing Specialist',
        field: 'Creative',
        category: 'Creative & Design',
        description: 'Market products/services online - creative strategies, measurable results, rapidly evolving field.',
        skills: ['Creativity', 'Analytical Skills', 'Communication Skills'],
        exams: ['Google Digital Garage Certification', 'HubSpot Inbound Certification'],
        roadmap: ['Beginner: Digital Marketing Fundamentals & Social Media', 'Intermediate: SEO, SEM, Analytics', 'Advanced: Campaign Management & ROI']
    },

    // Medical & Service Careers
    'nurse': {
        title: 'Nurse / Nursing Professional',
        field: 'Medical',
        category: 'Medical & Service',
        description: 'Healthcare professional caring for patients - essential service, good job security, helping profession.',
        skills: ['Communication Skills', 'Discipline & Consistency', 'Leadership Qualities'],
        exams: ['NEET for nursing', 'AIIMS Nursing Exam'],
        roadmap: ['Beginner: Basic Nursing Training', 'Intermediate: Specialized Nursing Courses', 'Advanced: Advanced Nursing Degrees']
    },
    'lab-technician': {
        title: 'Lab Technician / Medical Technologist',
        field: 'Medical',
        category: 'Medical & Service',
        description: 'Perform laboratory tests and analysis - technical role, essential for diagnostics, decent salary.',
        skills: ['Analytical Skills', 'Discipline & Consistency', 'Logical Thinking'],
        exams: ['DMLT (Diploma in Medical Lab Technology)', 'BMLT'],
        roadmap: ['Beginner: Diploma in MLT', 'Intermediate: Specialized Lab Techniques', 'Advanced: Advanced Pathology Courses']
    },
    'medical-coder': {
        title: 'Medical Coding Specialist',
        field: 'Medical',
        category: 'Medical & Service',
        description: 'Code medical procedures and diagnoses - growing field, decent salary, flexible remote work.',
        skills: ['Analytical Skills', 'Discipline & Consistency', 'Communication Skills'],
        exams: ['AAPC Certification', 'AHIMA Coding Certification'],
        roadmap: ['Beginner: Medical Terminology & ICD Codes', 'Intermediate: Coding Standards & Guidelines', 'Advanced: Medical Records Management']
    },
    'public-health-worker': {
        title: 'Public Health Worker / Community Health',
        field: 'Medical',
        category: 'Medical & Service',
        description: 'Work in public health and community welfare - social impact, government jobs, meaningful work.',
        skills: ['Communication Skills', 'Leadership Qualities', 'Discipline & Consistency'],
        exams: ['NEET for Public Health', 'State Health Services'],
        roadmap: ['Beginner: Public Health Fundamentals', 'Intermediate: Community Health Program', 'Advanced: Public Health Administration']
    },

    // Alternative & Emerging Careers
    'management-consultant': {
        title: 'Management Consultant',
        field: 'Business',
        category: 'Alternative Options',
        description: 'Advise organizations on strategy and operations - prestigious, high-paying, problem-solving.',
        skills: ['Analytical Skills', 'Communication Skills', 'Leadership Qualities'],
        exams: ['None - Experience-Based'],
        roadmap: ['Beginner: MBA Program', 'Intermediate: Entry as Associate Consultant', 'Advanced: Senior Consultant & Partner Track']
    },
    'financial-analyst': {
        title: 'Financial Analyst',
        field: 'Business',
        category: 'Alternative Options',
        description: 'Analyze financial data for investment decisions - lucrative, analytical, growing fintech sector.',
        skills: ['Analytical Skills', 'Logical Thinking', 'Discipline & Consistency'],
        exams: ['CFA', 'FRM', 'CPA'],
        roadmap: ['Beginner: Finance & Excel Mastery', 'Intermediate: Financial Modeling & Valuation', 'Advanced: Investment Analysis']
    },
    'environmental-scientist': {
        title: 'Environmental Scientist',
        field: 'Science',
        category: 'Alternative Options',
        description: 'Work on environmental conservation and sustainability - meaningful work, growing importance.',
        skills: ['Analytical Skills', 'Discipline & Consistency', 'Research Skills'],
        exams: ['GATE Environmental Science', 'NET Environmental Science'],
        roadmap: ['Beginner: Environmental Science Fundamentals', 'Intermediate: Research Methods', 'Advanced: Advanced Environmental Studies']
    },
    'event-manager': {
        title: 'Event Manager / Coordinator',
        field: 'Creative',
        category: 'Alternative Options',
        description: 'Plan and execute events - creative, dynamic, good income from corporate and social events.',
        skills: ['Creativity', 'Communication Skills', 'Leadership Qualities'],
        exams: ['None - Experience-Based'],
        roadmap: ['Beginner: Event Planning Fundamentals', 'Intermediate: Vendor & Logistics Management', 'Advanced: Large Event Coordination']
    },
    'logistics-manager': {
        title: 'Logistics & Supply Chain Manager',
        field: 'Business',
        category: 'Alternative Options',
        description: 'Manage supply chain and logistics - crucial for business, growing e-commerce sector.',
        skills: ['Analytical Skills', 'Leadership Qualities', 'Discipline & Consistency'],
        exams: ['APICS CSCP', 'APICS CPIM'],
        roadmap: ['Beginner: Supply Chain Basics', 'Intermediate: Inventory & Warehouse Management', 'Advanced: Strategic Supply Chain Planning']
    }
};

// ============================================
// DOM ELEMENTS & STATE MANAGEMENT
// ============================================

const form = document.getElementById('careerQuestionnaireForm');
const nextBtn = document.getElementById('nextBtn');
const prevBtn = document.getElementById('prevBtn');
const submitBtn = document.getElementById('submitBtn');
const currentStepSpan = document.getElementById('currentStep');
const totalStepsSpan = document.getElementById('totalSteps');
const progressFill = document.getElementById('progressFill');
const questionnairesWrapper = document.querySelector('.questionnaire-wrapper');
const resultsSection = document.getElementById('resultsSection');
const loadingOverlay = document.getElementById('loadingOverlay');

let currentQuestion = 1;
const totalQuestions = 7;
let allAnswers = {};

// ============================================
// QUESTION NAVIGATION
// ============================================

function showQuestion(questionNumber) {
    // Hide all questions
    document.querySelectorAll('.question-card').forEach(card => {
        card.classList.add('hidden');
    });

    // Show current question
    document.getElementById(`question${questionNumber}`).classList.remove('hidden');

    // Update progress
    currentStepSpan.textContent = questionNumber;
    const progressPercentage = (questionNumber / totalQuestions) * 100;
    progressFill.style.width = progressPercentage + '%';

    // Update button visibility
    if (questionNumber === 1) {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'inline-block';
        submitBtn.classList.add('hidden');
    } else if (questionNumber === totalQuestions) {
        prevBtn.style.display = 'inline-block';
        nextBtn.style.display = 'none';
        submitBtn.classList.remove('hidden');
    } else {
        prevBtn.style.display = 'inline-block';
        nextBtn.style.display = 'inline-block';
        submitBtn.classList.add('hidden');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function isCurrentQuestionAnswered() {
    if (currentQuestion === 7) {
        // Question 7 uses checkboxes - at least one must be selected
        const checkedBoxes = document.querySelectorAll('input[name="question7"]:checked');
        return checkedBoxes.length > 0;
    } else {
        // Other questions use radio buttons
        const selectedOption = document.querySelector(`input[name="question${currentQuestion}"]:checked`);
        return selectedOption !== null;
    }
}

nextBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (isCurrentQuestionAnswered()) {
        if (currentQuestion < totalQuestions) {
            currentQuestion++;
            showQuestion(currentQuestion);
        }
    } else {
        alert('Please select an option before proceeding');
    }
});

prevBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (currentQuestion > 1) {
        currentQuestion--;
        showQuestion(currentQuestion);
    }
});

submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    
    if (isCurrentQuestionAnswered()) {
        generateResults();
    } else {
        alert('Please select an option for the last question');
    }
});

// ============================================
// CAREER RECOMMENDATION ALGORITHM
// ============================================

function collectAnswers() {
    const answers = {};
    
    // Collect all radio button answers
    for (let i = 1; i <= 6; i++) {
        const selected = document.querySelector(`input[name="question${i}"]:checked`);
        if (selected) {
            answers[`q${i}`] = selected.value;
        }
    }
    
    // Collect checkbox answers for question 7
    const checkedBoxes = document.querySelectorAll('input[name="question7"]:checked');
    answers.q7 = Array.from(checkedBoxes).map(box => box.value);
    
    return answers;
}

function calculateCareerMatch(answers) {
    const scores = {};
    
    // Initialize scores for all careers
    Object.keys(careerDatabase).forEach(career => {
        scores[career] = 0;
    });

    // Scoring based on education level (Q1)
    const educationLevel = answers.q1;
    if (educationLevel === 'engineering') {
        scores['software-developer'] += 3;
        scores['ai-ml-engineer'] += 2;
        scores['cloud-engineer'] += 2;
    } else if (educationLevel === 'postgraduate') {
        scores['college-lecturer'] += 3;
        scores['academic-researcher'] += 2;
    }

    // Scoring based on stream/domain (Q2)
    const stream = answers.q2;
    if (stream === 'cs-it') {
        scores['software-developer'] += 3;
        scores['web-developer'] += 3;
        scores['mobile-developer'] += 2;
        scores['ai-ml-engineer'] += 3;
        scores['cybersecurity'] += 2;
    } else if (stream === 'science') {
        scores['data-scientist'] += 3;
        scores['environmental-scientist'] += 2;
        scores['academic-researcher'] += 2;
    } else if (stream === 'commerce') {
        scores['business-analyst'] += 3;
        scores['mba-professional'] += 3;
        scores['financial-analyst'] += 2;
    } else if (stream === 'arts-humanities') {
        scores['content-creator'] += 2;
        scores['online-educator'] += 2;
    } else if (stream === 'medical') {
        scores['nurse'] += 3;
        scores['lab-technician'] += 2;
    }

    // Scoring based on career interest (Q3)
    const careerInterest = answers.q3;
    if (careerInterest === 'government') {
        scores['upsc'] += 3;
        scores['ssc'] += 3;
        scores['banking'] += 2;
        scores['railway'] += 2;
    } else if (careerInterest === 'private-sector') {
        scores['software-developer'] += 2;
        scores['business-analyst'] += 2;
        scores['ui-ux-designer'] += 2;
    } else if (careerInterest === 'startup') {
        scores['entrepreneur'] += 3;
        scores['web-developer'] += 2;
    } else if (careerInterest === 'teaching') {
        scores['school-teacher'] += 3;
        scores['college-lecturer'] += 2;
    } else if (careerInterest === 'creative') {
        scores['ui-ux-designer'] += 3;
        scores['graphic-designer'] += 3;
        scores['animator'] += 2;
        scores['content-creator'] += 2;
    }

    // Scoring based on work preference (Q4)
    const workPref = answers.q4;
    if (workPref === 'desk-job') {
        scores['software-developer'] += 2;
        scores['data-scientist'] += 2;
        scores['business-analyst'] += 2;
    } else if (workPref === 'helping-people') {
        scores['school-teacher'] += 2;
        scores['nurse'] += 2;
        scores['public-health-worker'] += 2;
    } else if (workPref === 'research-analysis') {
        scores['data-scientist'] += 3;
        scores['academic-researcher'] += 2;
    } else if (workPref === 'creative-flexible') {
        scores['content-creator'] += 3;
        scores['animator'] += 2;
    }

    // Scoring based on priorities (Q5)
    const priority = answers.q5;
    if (priority === 'security') {
        scores['upsc'] += 3;
        scores['ssc'] += 2;
        scores['banking'] += 2;
    } else if (priority === 'salary') {
        scores['ai-ml-engineer'] += 2;
        scores['management-consultant'] += 2;
        scores['entrepreneur'] += 2;
    } else if (priority === 'work-life-balance') {
        scores['online-educator'] += 2;
        scores['freelance-roles'] = 1;
    } else if (priority === 'social-service') {
        scores['teaching-exam'] += 2;
        scores['public-health-worker'] += 2;
    } else if (priority === 'passion') {
        scores['content-creator'] += 2;
        scores['entrepreneur'] += 2;
    }

    // Scoring based on exam preparation willingness (Q6)
    const examPrep = answers.q6;
    if (examPrep === 'long-term') {
        scores['upsc'] += 3;
        scores['ssc'] += 2;
        scores['tnpsc'] += 2;
    } else if (examPrep === 'skill-based') {
        scores['software-developer'] += 2;
        scores['web-developer'] += 2;
    }

    // Scoring based on skills (Q7)
    const skills = answers.q7;
    if (skills.includes('logical-thinking')) {
        scores['software-developer'] += 2;
        scores['data-scientist'] += 2;
    }
    if (skills.includes('communication')) {
        scores['school-teacher'] += 2;
        scores['business-analyst'] += 1;
    }
    if (skills.includes('leadership')) {
        scores['mba-professional'] += 2;
        scores['entrepreneur'] += 2;
    }
    if (skills.includes('creativity')) {
        scores['ui-ux-designer'] += 2;
        scores['animator'] += 2;
        scores['content-creator'] += 2;
    }
    if (skills.includes('analytical')) {
        scores['data-scientist'] += 2;
        scores['financial-analyst'] += 2;
    }
    if (skills.includes('discipline')) {
        scores['upsc'] += 1;
        scores['academic-researcher'] += 1;
    }

    return scores;
}

function getTopCareers(scores, count = 5) {
    // Group careers by category for diverse selection
    const categorizedCareers = {};
    
    Object.entries(scores).forEach(([careerKey, score]) => {
        const career = careerDatabase[careerKey];
        if (career && career.category) {
            if (!categorizedCareers[career.category]) {
                categorizedCareers[career.category] = [];
            }
            categorizedCareers[career.category].push({ key: careerKey, score });
        }
    });
    
    // Sort careers within each category by score
    Object.keys(categorizedCareers).forEach(category => {
        categorizedCareers[category].sort((a, b) => b.score - a.score);
    });
    
    // Select diverse careers from different categories
    const selectedCareers = [];
    const categories = Object.keys(categorizedCareers).sort();
    const careerIndex = {};
    
    // Ensure at least one career from each category if available
    while (selectedCareers.length < count) {
        let foundNew = false;
        
        for (const category of categories) {
            if (selectedCareers.length >= count) break;
            
            if (!careerIndex[category]) careerIndex[category] = 0;
            
            if (careerIndex[category] < categorizedCareers[category].length) {
                const career = categorizedCareers[category][careerIndex[category]];
                if (!selectedCareers.includes(career.key)) {
                    selectedCareers.push(career.key);
                    foundNew = true;
                }
                careerIndex[category]++;
            }
        }
        
        // If still not enough and no new careers found, add remaining highest-scored careers
        if (!foundNew || selectedCareers.length < count) {
            const allCareers = Object.entries(scores)
                .filter(([key]) => !selectedCareers.includes(key))
                .sort((a, b) => b[1] - a[1]);
            
            if (allCareers.length === 0) break;
            selectedCareers.push(allCareers[0][0]);
        }
    }
    
    return selectedCareers.slice(0, count);
}

function getAlternativeCareers(scores, topCareers, count = 6) {
    // Group remaining careers by category
    const categorizedCareers = {};
    
    Object.entries(scores).forEach(([careerKey, score]) => {
        if (!topCareers.includes(careerKey)) {
            const career = careerDatabase[careerKey];
            if (career && career.category) {
                if (!categorizedCareers[career.category]) {
                    categorizedCareers[career.category] = [];
                }
                categorizedCareers[career.category].push({ key: careerKey, score });
            }
        }
    });
    
    // Sort careers within each category by score
    Object.keys(categorizedCareers).forEach(category => {
        categorizedCareers[category].sort((a, b) => b.score - a.score);
    });
    
    // Select diverse careers from different categories
    const selectedCareers = [];
    const categories = Object.keys(categorizedCareers).sort();
    const careerIndex = {};
    
    // Distribute selection across categories
    while (selectedCareers.length < count) {
        let foundNew = false;
        
        for (const category of categories) {
            if (selectedCareers.length >= count) break;
            
            if (!careerIndex[category]) careerIndex[category] = 0;
            
            if (careerIndex[category] < categorizedCareers[category].length) {
                const career = categorizedCareers[category][careerIndex[category]];
                if (!selectedCareers.includes(career.key)) {
                    selectedCareers.push(career.key);
                    foundNew = true;
                }
                careerIndex[category]++;
            }
        }
        
        if (!foundNew) break;
    }
    
    return selectedCareers.slice(0, count);
}

// ============================================
// RESULTS GENERATION & DISPLAY
// ============================================

function generateResults() {
    allAnswers = collectAnswers();
    
    // Convert old format (q1, q2...) to new format (question1, question2...)
    const formattedAnswers = {};
    Object.keys(allAnswers).forEach(key => {
        const questionNum = key.replace('q', 'question');
        formattedAnswers[questionNum] = allAnswers[key];
    });
    
    const scores = calculateCareerMatch(allAnswers);
    const topCareers = getTopCareers(scores, 5);
    const alternativeCareers = getAlternativeCareers(scores, topCareers, 6);

    // Save career data to localStorage with both formats for compatibility
    localStorage.setItem('topCareers', JSON.stringify(topCareers));
    localStorage.setItem('alternativeCareers', JSON.stringify(alternativeCareers));
    localStorage.setItem('careerScores', JSON.stringify(scores));
    localStorage.setItem('questionsAnswered', JSON.stringify(formattedAnswers));
    localStorage.setItem('selectedCareer', topCareers[0]);
    syncCurrentUserData({
        selectedCareer: topCareers[0],
        questionnaireCompletedAt: new Date().toISOString()
    });
    
    // Get and store student name
    const studentName = localStorage.getItem('studentName') || 'Learner';
    localStorage.setItem('studentName', studentName);
    
    // Hide questionnaire, show loading
    questionnairesWrapper.classList.add('hidden');
    loadingOverlay.classList.remove('hidden');

    // Simulate processing time and redirect to Career Suggestions Page
    setTimeout(() => {
        window.location.href = 'career-suggestions.html';
    }, 1500);
}

function displayResults(topCareers, alternativeCareers) {
    // Display user name
    const userName = localStorage.getItem('studentName') || 'User';
    document.getElementById('studentNameDisplay').textContent = userName;
    
    // Display education summary
    const educationDisplay = formatOption(allAnswers.q1);
    const streamDisplay = formatOption(allAnswers.q2);
    
    document.getElementById('educationDisplay').textContent = educationDisplay;
    document.getElementById('streamDisplay').textContent = streamDisplay;

    // Display primary careers
    const primaryContainer = document.getElementById('primaryCareers');
    primaryContainer.innerHTML = '';
    
    topCareers.forEach((careerKey, index) => {
        const career = careerDatabase[careerKey];
        const card = createCareerCard(career, careerKey, true);
        primaryContainer.appendChild(card);
    });

    // Display alternative careers
    const alternativeContainer = document.getElementById('alternativeCareers');
    alternativeContainer.innerHTML = '';
    
    alternativeCareers.forEach(careerKey => {
        const career = careerDatabase[careerKey];
        const card = createCareerCard(career, careerKey, false);
        alternativeContainer.appendChild(card);
    });

    // Display roadmaps
    const roadmapContainer = document.getElementById('roadmapCards');
    roadmapContainer.innerHTML = '';
    
    topCareers.slice(0, 2).forEach(careerKey => {
        const career = careerDatabase[careerKey];
        const roadmapCard = createRoadmapCard(career, careerKey);
        roadmapContainer.appendChild(roadmapCard);
    });
}

function createCareerCard(career, careerKey, isPrimary) {
    const card = document.createElement('div');
    card.className = `career-card ${isPrimary ? 'primary' : 'alternative'}`;
    
    card.innerHTML = `
        <div class="card-header">
            <h4>${career.title}</h4>
            <span class="card-category">${career.category}</span>
        </div>
        <p class="card-description">${career.description}</p>
        <div class="card-details">
            <div class="detail-item">
                <strong>📋 Required Exams:</strong>
                <p>${career.exams.join(', ') || 'Skill-Based (No Specific Exam)'}</p>
            </div>
            <div class="detail-item">
                <strong>💼 Key Skills:</strong>
                <p>${career.skills.join(', ')}</p>
            </div>
        </div>
        <button class="btn btn-sm btn-outline" onclick="viewCareerDetails('${careerKey}')">
            Learn More →
        </button>
    `;
    
    return card;
}



function formatOption(value) {
    return value
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function viewCareerDetails(careerKey) {
    const career = careerDatabase[careerKey];
    
    // Store career data in both sessionStorage and localStorage
    if (careerKey) {
        const allTopCareers = Array.from(document.querySelectorAll('.career-card.primary')).map(card => {
            const title = card.querySelector('h4').textContent;
            return Object.keys(careerDatabase).find(key => careerDatabase[key].title === title);
        });
        
        // Session Storage (current session)
        sessionStorage.setItem('selectedCareers', JSON.stringify(allTopCareers));
        sessionStorage.setItem('selectedCareer', careerKey);
        sessionStorage.setItem('questionsAnswered', JSON.stringify(allAnswers));
        
        // Local Storage (persistent)
        localStorage.setItem('selectedCareers', JSON.stringify(allTopCareers));
        localStorage.setItem('selectedCareer', careerKey);
        localStorage.setItem('questionsAnswered', JSON.stringify(allAnswers));
        syncCurrentUserData({ selectedCareer: careerKey });
    }
    
    // Redirect to career dashboard
    window.location.href = 'career-dashboard.html';
}

// ============================================
// ACTION BUTTON HANDLERS
// ============================================

document.getElementById('retakeBtn').addEventListener('click', () => {
    // Reset form and show questionnaire again
    form.reset();
    currentQuestion = 1;
    resultsSection.classList.add('hidden');
    questionnairesWrapper.classList.remove('hidden');
    showQuestion(1);
});

document.getElementById('changePreferenceBtn').addEventListener('click', () => {
    form.reset();
    currentQuestion = 1;
    resultsSection.classList.add('hidden');
    questionnairesWrapper.classList.remove('hidden');
    showQuestion(1);
});

// ============================================
// INITIALIZATION
// ============================================

totalStepsSpan.textContent = totalQuestions;
showQuestion(1);

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        e.preventDefault();
        if (currentQuestion < totalQuestions) {
            nextBtn.click();
        } else {
            submitBtn.click();
        }
    }
});
