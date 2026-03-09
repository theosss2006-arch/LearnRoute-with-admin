// Career Dashboard - Student-Focused Learning Path

// ============================================
// SESSION & DATA RETRIEVAL
// ============================================

let dashboardData = {
    studentName: '',
    selectedCareer: '',
    careerDetails: null,
    relevantColleges: []
};

// Initialize dashboard on page load
window.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
});

function initializeDashboard() {
    // Check authentication
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    // Get student data
    dashboardData.studentName = localStorage.getItem('studentName') || 'Learner';
    dashboardData.selectedCareer = localStorage.getItem('selectedCareer');

    // Validate data
    if (!dashboardData.selectedCareer) {
        alert('Please select a career from the suggestions page first.');
        window.location.href = 'career-suggestions.html';
        return;
    }

    // Display student name
    document.getElementById('studentName').textContent = dashboardData.studentName;
    document.getElementById('studentNameNav').textContent = dashboardData.studentName;

    // Load and display career details
    loadCareerDetails();

    // Display notices posted by admin
    displayStudentNotices();
    
    // Display colleges
    displayRelevantColleges();

    // Setup event listeners
    setupEventListeners();
}

// ============================================
// CAREER DATABASE (COMPREHENSIVE)
// ============================================

const careerDatabase = {
    'upsc': {
        title: 'UPSC (IAS, IPS, IFS)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'Union Public Service Commission - Highly prestigious government positions with excellent job security.',
        skills: ['Logical Thinking', 'Current Affairs Knowledge', 'Analytical Skills', 'Communication Skills', 'General Knowledge'],
        entryPath: 'UPSC Civil Services Exam',
        prepTime: 'Long',
        salaryRange: '₹56,100 - ₹1,75,900',
        jobSecurity: 'Very High',
        growthPotential: 'Leadership',
        phase1: 'Master NCERT curriculum and basic concepts',
        phase2: 'In-depth study of philosophy, geography, and economics',
        phase3: 'Interview preparation and mock tests',
        motivation: 'You\'ve chosen to serve the nation at the highest administrative level! Your dedication will shape the future of India.',
        relatedCareers: ['tnpsc', 'railway']
    },

    'tnpsc': {
        title: 'TNPSC / State Public Service Commission',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'State-level competitive exams offering secure government jobs in administration.',
        skills: ['Discipline & Consistency', 'Analytical Skills', 'Communication Skills', 'State Knowledge', 'Problem-Solving'],
        entryPath: 'State PSC Exam',
        prepTime: 'Medium',
        salaryRange: '₹23,000 - ₹1,10,000',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        phase1: 'Learn state constitution and local governance',
        phase2: 'Study state history, geography, and current affairs',
        phase3: 'Mock interviews and aptitude training',
        motivation: 'Excellent choice! State government roles offer stability and a chance to directly serve your community.',
        relatedCareers: ['ssc', 'banking']
    },

    'ssc': {
        title: 'SSC (CGL, CHSL, MTS)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'Staff Selection Commission exams offering popular and accessible government positions.',
        skills: ['Logical Thinking', 'Mathematical Prowess', 'English Proficiency', 'Discipline & Consistency'],
        entryPath: 'SSC CGL / SSC CHSL / SSC MTS',
        prepTime: 'Short',
        salaryRange: '₹20,600 - ₹92,300',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        phase1: 'Strengthen quantitative aptitude foundations',
        phase2: 'Excel in English and general awareness',
        phase3: 'Speed and accuracy training through practice tests',
        motivation: 'Smart choice! SSC exams are highly accessible and lead to secure, well-paying government jobs.',
        relatedCareers: ['banking', 'railway']
    },

    'banking': {
        title: 'Banking Exams (IBPS, SBI PO/Clerk)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'Banking sector jobs with strong financial packages and excellent career growth.',
        skills: ['Analytical Skills', 'Mathematical Aptitude', 'Communication Skills', 'Attention to Detail'],
        entryPath: 'SBI PO / SBI Clerk / IBPS PO / IBPS Clerk',
        prepTime: 'Short',
        salaryRange: '₹20,000 - ₹1,50,000',
        jobSecurity: 'Very High',
        growthPotential: 'High',
        phase1: 'Master banking fundamentals and financial concepts',
        phase2: 'Develop speed in quantitative and reasoning sections',
        phase3: 'Interview preparation and current affairs updates',
        motivation: 'Great path! Banking offers stable employment, excellent benefits, and opportunities for growth into management roles.',
        relatedCareers: ['ssc', 'financial-analyst']
    },

    'railway': {
        title: 'Railway Recruitment Board (RRB)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'Indian Railways recruitment offering large-scale job opportunities.',
        skills: ['Logical Thinking', 'Technical Knowledge', 'Discipline & Consistency', 'Safety Awareness'],
        entryPath: 'RRB NTPC / RRB Group D / RRB JE',
        prepTime: 'Short',
        salaryRange: '₹18,000 - ₹78,900',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        phase1: 'Learn railway operations and technical basics',
        phase2: 'Strengthen aptitude in reasoning and mathematics',
        phase3: 'Mock tests and physical fitness preparation',
        motivation: 'Excellent opportunity! Railway jobs offer incredible job security and a chance to work in India\'s crucial transportation backbone.',
        relatedCareers: ['ssc', 'defence']
    },

    'defence': {
        title: 'Defence Services (Army, Navy, Air Force)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'National defence services - premium prestige and patriotic service.',
        skills: ['Leadership Qualities', 'Discipline & Consistency', 'Physical Fitness', 'Tactical Thinking'],
        entryPath: 'UPSC CDS / NDA / AFCAT / SSB Interview',
        prepTime: 'Long',
        salaryRange: '₹56,100 - ₹2,50,000',
        jobSecurity: 'Very High',
        growthPotential: 'Leadership',
        phase1: 'Build physical fitness and basic military knowledge',
        phase2: 'Comprehensive exam preparation and tactics study',
        phase3: 'SSB interview training and leadership development',
        motivation: 'Honorable choice! Serving in defence combines job security with the pride of protecting your nation.',
        relatedCareers: ['upsc']
    },

    'software-developer': {
        title: 'Software Developer',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Design and develop software applications with high demand and competitive salaries.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Programming Proficiency', 'Problem-Solving', 'System Design'],
        entryPath: 'B.Tech / Bootcamp / Self-Taught + Portfolio',
        prepTime: 'Medium',
        salaryRange: '₹3,00,000 - ₹25,00,000',
        jobSecurity: 'High',
        growthPotential: 'Very High',
        phase1: 'Master programming fundamentals (Java/Python)',
        phase2: 'Learn data structures, algorithms, and databases',
        phase3: 'Build projects and master system design',
        motivation: 'Perfect choice! Tech is booming, salaries are excellent, and you\'ll work on cutting-edge problems that matter globally.',
        relatedCareers: ['web-developer', 'data-scientist']
    },

    'web-developer': {
        title: 'Web Developer',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Build responsive websites and applications - creative and technical.',
        skills: ['Logical Thinking', 'Creativity', 'Frontend Skills', 'Backend Knowledge', 'UI/UX Awareness'],
        entryPath: 'Bootcamp / Self-Taught / B.Tech + Portfolio',
        prepTime: 'Short',
        salaryRange: '₹2,50,000 - ₹20,00,000',
        jobSecurity: 'High',
        growthPotential: 'High',
        phase1: 'Learn HTML, CSS, and JavaScript fundamentals',
        phase2: 'Master React/Vue and backend technologies',
        phase3: 'Full-stack development and deployment expertise',
        motivation: 'Fantastic path! Web development offers flexibility, remote work opportunities, and creative freedom combined with technical challenge.',
        relatedCareers: ['ui-ux-designer', 'software-developer']
    },

    'data-scientist': {
        title: 'Data Scientist',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Extract insights from data using ML/AI - highly paid and cutting-edge.',
        skills: ['Analytical Skills', 'Statistical Knowledge', 'Programming', 'Machine Learning', 'Data Visualization'],
        entryPath: 'B.Tech / M.Tech / Certifications + Projects',
        prepTime: 'Medium',
        salaryRange: '₹4,00,000 - ₹30,00,000',
        jobSecurity: 'High',
        growthPotential: 'Very High',
        phase1: 'Build strong statistics and Python foundation',
        phase2: 'Master machine learning algorithms and tools',
        phase3: 'Work on real-world data projects and competitions',
        motivation: 'Brilliant choice! You\'re entering one of the most sought-after fields. Data scientists are revolutionizing every industry!',
        relatedCareers: ['ai-ml-engineer', 'business-analyst']
    },

    'ai-ml-engineer': {
        title: 'AI / Machine Learning Engineer',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Build intelligent systems with AI/ML - innovative and highest-paying tech roles.',
        skills: ['Logical Thinking', 'Advanced Mathematics', 'Deep Learning', 'Programming', 'Neural Networks'],
        entryPath: 'B.Tech / M.Tech / Advanced Certifications + Projects',
        prepTime: 'Long',
        salaryRange: '₹5,00,000 - ₹40,00,000',
        jobSecurity: 'Very High',
        growthPotential: 'Very High',
        phase1: 'Master calculus, linear algebra, and Python',
        phase2: 'Deep dive into deep learning and neural networks',
        phase3: 'Build advanced AI models and research papers',
        motivation: 'Incredible opportunity! You\'re at the forefront of AI revolution. Your work will reshape how humans and machines interact!',
        relatedCareers: ['data-scientist', 'cybersecurity']
    },

    'cybersecurity': {
        title: 'Cyber Security Analyst',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Protect systems from cyber threats - critical and premium compensation.',
        skills: ['Logical Thinking', 'Network Knowledge', 'Security Protocols', 'Ethical Hacking', 'Threat Analysis'],
        entryPath: 'B.Tech + CEH / Security+ Certifications',
        prepTime: 'Long',
        salaryRange: '₹4,00,000 - ₹25,00,000',
        jobSecurity: 'Very High',
        growthPotential: 'High',
        phase1: 'Master networking fundamentals and protocols',
        phase2: 'Learn security tools and ethical hacking',
        phase3: 'Certifications and real-world penetration testing',
        motivation: 'Smart choice! Cybersecurity is critically needed, highly paid, and offers the satisfaction of protecting people and organizations.',
        relatedCareers: ['software-developer', 'cloud-engineer']
    },

    'ui-ux-designer': {
        title: 'UI/UX Designer',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Design user interfaces and experiences - creative and technical blend.',
        skills: ['Creativity', 'Logical Thinking', 'Design Tools', 'User Psychology', 'Communication Skills'],
        entryPath: 'Design Degree / Bootcamp + Portfolio',
        prepTime: 'Short',
        salaryRange: '₹2,50,000 - ₹18,00,000',
        jobSecurity: 'High',
        growthPotential: 'High',
        phase1: 'Learn design fundamentals and tools (Figma, XD)',
        phase2: 'Master UX research and user testing',
        phase3: 'Build impressive portfolio projects',
        motivation: 'Creative and strategic! As a UX designer, you\'ll shape how millions of people interact with technology daily.',
        relatedCareers: ['web-developer', 'digital-marketer']
    },

    'digital-marketer': {
        title: 'Digital Marketing Specialist',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Market products/services online - creative and analytical blend.',
        skills: ['Creativity', 'Analytical Skills', 'Communication', 'Social Media Mastery', 'SEO/SEM Knowledge'],
        entryPath: 'Degree + Certifications + Portfolio',
        prepTime: 'Short',
        salaryRange: '₹2,00,000 - ₹15,00,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        phase1: 'Learn digital marketing fundamentals',
        phase2: 'Master SEO, SEM, social media, and analytics',
        phase3: 'Campaign management and ROI optimization',
        motivation: 'Dynamic and rewarding! Digital marketers drive business growth and constantly learn emerging trends and technologies.',
        relatedCareers: ['ui-ux-designer', 'entrepreneur']
    },

    'business-analyst': {
        title: 'Business Analyst',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Bridge business and technology - analyze processes and recommend improvements.',
        skills: ['Analytical Skills', 'Communication Skills', 'Business Acumen', 'Technical Knowledge', 'Problem-Solving'],
        entryPath: 'B.Tech / BBA + Experience',
        prepTime: 'Medium',
        salaryRange: '₹3,50,000 - ₹20,00,000',
        jobSecurity: 'High',
        growthPotential: 'High',
        phase1: 'Understand business processes and IT systems',
        phase2: 'Learn tools like JIRA, Tableau, and SQL',
        phase3: 'Project management and stakeholder communication',
        motivation: 'Strategic role! Business analysts are the bridge between business needs and tech solutions - highly valued across industries.',
        relatedCareers: ['software-developer', 'data-scientist']
    },

    'cloud-engineer': {
        title: 'Cloud Engineer',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Manage cloud infrastructure (AWS, Azure, GCP) - in-demand and high-paying.',
        skills: ['Logical Thinking', 'Cloud Platforms', 'Infrastructure Knowledge', 'Security', 'DevOps'],
        entryPath: 'B.Tech + Cloud Certifications',
        prepTime: 'Medium',
        salaryRange: '₹4,00,000 - ₹22,00,000',
        jobSecurity: 'Very High',
        growthPotential: 'High',
        phase1: 'Learn cloud fundamentals and architecture',
        phase2: 'Master cloud platforms (AWS/Azure/GCP)',
        phase3: 'Certifications and infrastructure automation',
        motivation: 'Perfect timing! Cloud is the future of computing, and skilled engineers are in massive demand globally.',
        relatedCareers: ['software-developer', 'cybersecurity']
    },

    'entrepreneur': {
        title: 'Entrepreneur / Startup Founder',
        category: 'Alternative & Emerging Careers',
        categoryBadge: 'Private',
        description: 'Start your own business/startup - unlimited potential and control.',
        skills: ['Leadership Qualities', 'Creativity', 'Risk Management', 'Financial Acumen', 'Networking'],
        entryPath: 'Business Plan + Execution',
        prepTime: 'Variable',
        salaryRange: '₹0 - Unlimited',
        jobSecurity: 'Low',
        growthPotential: 'Very High',
        phase1: 'Identify problem and validate market need',
        phase2: 'Build MVP and secure initial funding',
        phase3: 'Scale operations and expand team',
        motivation: 'Bold choice! Entrepreneurs shape the future. Your idea could solve real problems and change lives!',
        relatedCareers: ['business-analyst', 'digital-marketer']
    },

    'college-lecturer': {
        title: 'College Lecturer / Professor',
        category: 'Higher Studies & Academic Paths',
        categoryBadge: 'Government',
        description: 'Teach at higher education with research opportunities.',
        skills: ['Communication Skills', 'Analytical Skills', 'Leadership', 'Research Ability', 'Subject Expertise'],
        entryPath: 'M.Tech/M.Sc + NET + PhD',
        prepTime: 'Long',
        salaryRange: '₹36,000 - ₹1,40,000',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        phase1: 'Complete postgraduation in your subject',
        phase2: 'Prepare for NET exam and research fellowship',
        phase3: 'Pursue PhD and build research profile',
        motivation: 'Honorable path! As an educator, you\'ll inspire generations and contribute to academic advancement.',
        relatedCareers: ['academic-researcher', 'school-teacher']
    },

    'school-teacher': {
        title: 'School Teacher',
        category: 'Higher Studies & Academic Paths',
        categoryBadge: 'Government',
        description: 'Shape young minds - secure government/private jobs with summers off.',
        skills: ['Communication Skills', 'Leadership', 'Patience', 'Subject Knowledge', 'Classroom Management'],
        entryPath: 'B.Ed + State TET / CTET',
        prepTime: 'Medium',
        salaryRange: '₹20,000 - ₹80,000',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        phase1: 'Complete B.Ed and subject specialization',
        phase2: 'Prepare for TET/ CTET exams',
        phase3: 'Teach diverse learners and lead school projects',
        motivation: 'Meaningful choice! Teachers are nation builders. You\'ll shape future leaders and make a lasting impact.',
        relatedCareers: ['college-lecturer', 'academic-researcher']
    },

    'graphic-designer': {
        title: 'Graphic Designer',
        category: 'Alternative & Emerging Careers',
        categoryBadge: 'Private',
        description: 'Create visual content - artistic expression with growing demand.',
        skills: ['Creativity', 'Design Tools', 'Visual Communication', 'Attention to Detail', 'Branding Knowledge'],
        entryPath: 'Design Degree + Portfolio',
        prepTime: 'Short',
        salaryRange: '₹1,50,000 - ₹12,00,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        phase1: 'Learn design principles and Adobe Suite',
        phase2: 'Master branding and marketing design',
        phase3: 'Build impressive portfolio and network',
        motivation: 'Creative and rewarding! Your designs will be seen by millions and drive business success.',
        relatedCareers: ['ui-ux-designer', 'digital-marketer']
    },

    'content-creator': {
        title: 'Content Creator / Influencer',
        category: 'Alternative & Emerging Careers',
        categoryBadge: 'Hybrid',
        description: 'Create content for social media - flexible and multiple income streams.',
        skills: ['Creativity', 'Communication', 'Social Media Mastery', 'Storytelling', 'Consistency'],
        entryPath: 'Social Platform + Consistency',
        prepTime: 'Short',
        salaryRange: '₹50,000 - ₹50,00,000',
        jobSecurity: 'Low',
        growthPotential: 'High',
        phase1: 'Choose platform and content niche',
        phase2: 'Build consistent, quality content',
        phase3: 'Monetize and build brand partnerships',
        motivation: 'Modern and flexible! Content creators are the new celebrities. Build your empire while helping and entertaining your audience!',
        relatedCareers: ['digital-marketer', 'graphic-designer']
    },

    'hr-manager': {
        title: 'HR Manager',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Manage human resources - recruiting, training, employee relations.',
        skills: ['Communication Skills', 'Leadership Qualities', 'Emotional Intelligence', 'Problem-Solving', 'Compliance Knowledge'],
        entryPath: 'BBA / Degree + Experience + Certifications',
        prepTime: 'Medium',
        salaryRange: '₹2,50,000 - ₹18,00,000',
        jobSecurity: 'High',
        growthPotential: 'High',
        phase1: 'Learn HR fundamentals and employee relations',
        phase2: 'Master recruitment, training, and performance management',
        phase3: 'Strategic HR management and organizational development',
        motivation: 'People-focused career! HR professionals shape company cultures and help organizations thrive through their talent.',
        relatedCareers: ['business-analyst', 'marketing-manager']
    },

    'marketing-manager': {
        title: 'Marketing Manager',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Plan and execute marketing strategies - creative and analytical.',
        skills: ['Communication Skills', 'Creativity', 'Analytical Skills', 'Leadership', 'Data Analysis'],
        entryPath: 'BBA / Any Degree + Experience',
        prepTime: 'Medium',
        salaryRange: '₹2,50,000 - ₹20,00,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        phase1: 'Learn marketing fundamentals and consumer psychology',
        phase2: 'Master digital and traditional marketing strategies',
        phase3: 'Campaign management and ROI optimization',
        motivation: 'Dynamic role! Marketing drives business growth. You\'ll shape brand perception for millions of customers.',
        relatedCareers: ['digital-marketer', 'business-analyst']
    },

    'lawyer-advocate': {
        title: 'Lawyer / Advocate',
        category: 'Law & Judiciary Careers',
        categoryBadge: 'Private',
        description: 'Represent clients in courts and provide legal advisory services across civil, criminal, and corporate law.',
        skills: ['Communication Skills', 'Analytical Skills', 'Legal Reasoning', 'Research Ability', 'Negotiation'],
        entryPath: '5-Year LLB / 3-Year LLB + Bar Enrollment',
        prepTime: 'Long',
        salaryRange: '₹2,50,000 - ₹25,00,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        phase1: 'Build strong legal fundamentals with LLB',
        phase2: 'Intern with courts/law firms and improve drafting',
        phase3: 'Practice independently or join top legal firms',
        motivation: 'Respected profession! Law gives you the power to protect rights and create real social impact.',
        relatedCareers: ['judicial-services', 'business-analyst']
    },

    'judicial-services': {
        title: 'Judicial Services (Judge / Magistrate)',
        category: 'Law & Judiciary Careers',
        categoryBadge: 'Government',
        description: 'Enter state judiciary through judicial service exams and serve justice with long-term career stability.',
        skills: ['Analytical Skills', 'Discipline & Consistency', 'Legal Knowledge', 'Communication Skills', 'Ethics'],
        entryPath: 'LLB + State Judicial Service Examination',
        prepTime: 'Long',
        salaryRange: '₹7,00,000 - ₹18,00,000',
        jobSecurity: 'Very High',
        growthPotential: 'Leadership',
        phase1: 'Complete LLB and strengthen core legal subjects',
        phase2: 'Prepare civil/criminal/procedural law for judiciary exams',
        phase3: 'Crack mains + interview and begin judicial training',
        motivation: 'High-impact path! Judicial officers uphold justice and shape the legal framework of society.',
        relatedCareers: ['lawyer-advocate', 'upsc']
    }
};

// ============================================
// SOUTH INDIAN COLLEGES DATABASE
// ============================================

const collegesDatabase = {
    'software-developer': [
        {
            name: 'IIT Madras',
            website: 'https://www.iitm.ac.in/',
            location: 'Chennai, Tamil Nadu',
            placement: '99.5%',
            avgPackage: '₹21.5 LPA',
            highestPackage: '₹72 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'World-renowned for software engineering with excellent tech placements and strong industry connections.',
            ranking: '#3 in India (NIRF)',
            campus: '259 acres'
        },
        {
            name: 'IIT Bombay (considered for South)',
            website: 'https://www.iitb.ac.in/',
            location: 'Mumbai, Maharashtra',
            placement: '99.2%',
            avgPackage: '₹20.8 LPA',
            highestPackage: '₹68 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Top-tier tech institute with exceptional software developer placements and global opportunities.',
            ranking: '#2 in India (NIRF)',
            campus: '230 acres'
        },
        {
            name: 'NIT Trichy',
            website: 'https://www.nitt.edu/',
            location: 'Trichy, Tamil Nadu',
            placement: '97.8%',
            avgPackage: '₹14.2 LPA',
            highestPackage: '₹48 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Premier NIT with strong software placements, excellent alumni network in tech.',
            ranking: '#7 in India (NIRF)',
            campus: '422 acres'
        },
        {
            name: 'BITS Pilani - Hyderabad Campus',
            website: 'https://www.bits-pilani.ac.in/hyderabad/',
            location: 'Hyderabad, Telangana',
            placement: '98.5%',
            avgPackage: '₹17.5 LPA',
            highestPackage: '₹55 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Premium institute known for software engineering excellence and top tech company placements.',
            ranking: '#10 in India (NIRF)',
            campus: '204 acres'
        },
        {
            name: 'VIT Vellore',
            website: 'https://vit.ac.in/',
            location: 'Vellore, Tamil Nadu',
            placement: '94.2%',
            avgPackage: '₹12.5 LPA',
            highestPackage: '₹42 LPA',
            tier: 'Tier 2',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Strong placements in software companies, focus on coding and development skills.',
            ranking: '#17 in India (NIRF)',
            campus: '282 acres'
        }
    ],

    'web-developer': [
        {
            name: 'IIT Madras',
            location: 'Chennai, Tamil Nadu',
            placement: '99.5%',
            avgPackage: '₹21.5 LPA',
            highestPackage: '₹72 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Excellent for full-stack development with strong web development focus and tech industry placements.',
            ranking: '#3 in India (NIRF)',
            campus: '259 acres'
        },
        {
            name: 'BITS Pilani - Hyderabad Campus',
            location: 'Hyderabad, Telangana',
            placement: '98.5%',
            avgPackage: '₹17.5 LPA',
            highestPackage: '₹55 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Focus on web technologies and frameworks, strong placement in web companies.',
            ranking: '#10 in India (NIRF)',
            campus: '204 acres'
        },
        {
            name: 'IIIT Hyderabad',
            location: 'Hyderabad, Telangana',
            placement: '96.8%',
            avgPackage: '₹15.8 LPA',
            highestPackage: '₹51 LPA',
            tier: 'Tier 1',
            specialization: 'IT & Computer Science',
            whyMatch: 'Specialized in IT with strong curriculum for web and app development.',
            ranking: '#16 in India (NIRF)',
            campus: '93 acres'
        },
        {
            name: 'NIT Trichy',
            location: 'Trichy, Tamil Nadu',
            placement: '97.8%',
            avgPackage: '₹14.2 LPA',
            highestPackage: '₹48 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Strong web development placements with focus on practical coding skills.',
            ranking: '#7 in India (NIRF)',
            campus: '422 acres'
        }
    ],

    'data-scientist': [
        {
            name: 'IIT Madras',
            location: 'Chennai, Tamil Nadu',
            placement: '99.5%',
            avgPackage: '₹21.5 LPA',
            highestPackage: '₹72 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Strong data science and AI focus with excellent placements in analytics and ML roles.',
            ranking: '#3 in India (NIRF)',
            campus: '259 acres'
        },
        {
            name: 'IIT Bombay (considered for South)',
            location: 'Mumbai, Maharashtra',
            placement: '99.2%',
            avgPackage: '₹20.8 LPA',
            highestPackage: '₹68 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Leading institute for AI/ML research with top data science placements.',
            ranking: '#2 in India (NIRF)',
            campus: '230 acres'
        },
        {
            name: 'IIIT Hyderabad',
            location: 'Hyderabad, Telangana',
            placement: '96.8%',
            avgPackage: '₹15.8 LPA',
            highestPackage: '₹51 LPA',
            tier: 'Tier 1',
            specialization: 'IT & Computer Science',
            whyMatch: 'Specialized curriculum in data science and machine learning with strong ML placements.',
            ranking: '#16 in India (NIRF)',
            campus: '93 acres'
        },
        {
            name: 'BITS Pilani - Hyderabad Campus',
            location: 'Hyderabad, Telangana',
            placement: '98.5%',
            avgPackage: '₹17.5 LPA',
            highestPackage: '₹55 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Excellent data science curriculum with strong placements in analytics companies.',
            ranking: '#10 in India (NIRF)',
            campus: '204 acres'
        }
    ],

    'ai-ml-engineer': [
        {
            name: 'IIT Madras',
            location: 'Chennai, Tamil Nadu',
            placement: '99.5%',
            avgPackage: '₹21.5 LPA',
            highestPackage: '₹72 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Leading AI/ML research hub with excellent placement in top AI companies.',
            ranking: '#3 in India (NIRF)',
            campus: '259 acres'
        },
        {
            name: 'IIT Bombay',
            location: 'Mumbai, Maharashtra',
            placement: '99.2%',
            avgPackage: '₹20.8 LPA',
            highestPackage: '₹68 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Top research in AI and deep learning, highest ML engineer packages in India.',
            ranking: '#2 in India (NIRF)',
            campus: '230 acres'
        },
        {
            name: 'IIIT Hyderabad',
            location: 'Hyderabad, Telangana',
            placement: '96.8%',
            avgPackage: '₹15.8 LPA',
            highestPackage: '₹51 LPA',
            tier: 'Tier 1',
            specialization: 'IT & Computer Science',
            whyMatch: 'Specialized in AI research with strong focus on neural networks and deep learning.',
            ranking: '#16 in India (NIRF)',
            campus: '93 acres'
        },
        {
            name: 'VIT Vellore',
            location: 'Vellore, Tamil Nadu',
            placement: '94.2%',
            avgPackage: '₹12.5 LPA',
            highestPackage: '₹42 LPA',
            tier: 'Tier 2',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Strong ML specialization with practical AI project opportunities.',
            ranking: '#17 in India (NIRF)',
            campus: '282 acres'
        }
    ],

    'cybersecurity': [
        {
            name: 'IIT Madras',
            location: 'Chennai, Tamil Nadu',
            placement: '99.5%',
            avgPackage: '₹21.5 LPA',
            highestPackage: '₹72 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Advanced cybersecurity curriculum with excellent placements in security companies.',
            ranking: '#3 in India (NIRF)',
            campus: '259 acres'
        },
        {
            name: 'BITS Pilani - Hyderabad Campus',
            location: 'Hyderabad, Telangana',
            placement: '98.5%',
            avgPackage: '₹17.5 LPA',
            highestPackage: '₹55 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Strong security specialization with practical hands-on cybersecurity training.',
            ranking: '#10 in India (NIRF)',
            campus: '204 acres'
        },
        {
            name: 'IIIT Hyderabad',
            location: 'Hyderabad, Telangana',
            placement: '96.8%',
            avgPackage: '₹15.8 LPA',
            highestPackage: '₹51 LPA',
            tier: 'Tier 1',
            specialization: 'IT & Computer Science',
            whyMatch: 'Specialized security courses with industry certifications in ethical hacking.',
            ranking: '#16 in India (NIRF)',
            campus: '93 acres'
        },
        {
            name: 'NIT Trichy',
            location: 'Trichy, Tamil Nadu',
            placement: '97.8%',
            avgPackage: '₹14.2 LPA',
            highestPackage: '₹48 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Strong placements in cybersecurity roles with focus on security protocols.',
            ranking: '#7 in India (NIRF)',
            campus: '422 acres'
        }
    ],

    'ui-ux-designer': [
        {
            name: 'BITS Pilani - Hyderabad Campus',
            location: 'Hyderabad, Telangana',
            placement: '98.5%',
            avgPackage: '₹17.5 LPA',
            highestPackage: '₹55 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering (Design Focus)',
            whyMatch: 'Strong design curriculum with excellent placements in tech and design companies.',
            ranking: '#10 in India (NIRF)',
            campus: '204 acres'
        },
        {
            name: 'NID Ahmedabad',
            location: 'Ahmedabad, Gujarat',
            placement: '95%',
            avgPackage: '₹10.2 LPA',
            highestPackage: '₹35 LPA',
            tier: 'Tier 1',
            specialization: 'Design & UX',
            whyMatch: 'India\'s premier design institute with focus on UX/UI and interaction design.',
            ranking: '#1 in Design (NIRF)',
            campus: '13 acres'
        },
        {
            name: 'IIT Bombay',
            location: 'Mumbai, Maharashtra',
            placement: '99.2%',
            avgPackage: '₹20.8 LPA',
            highestPackage: '₹68 LPA',
            tier: 'Tier 1',
            specialization: 'Design & Computer Science',
            whyMatch: 'Strong design-tech program with excellent placements in design companies.',
            ranking: '#2 in India (NIRF)',
            campus: '230 acres'
        },
        {
            name: 'SAIC Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '92%',
            avgPackage: '₹9.8 LPA',
            highestPackage: '₹33 LPA',
            tier: 'Tier 2',
            specialization: 'Design & Product Design',
            whyMatch: 'Leading design school with strong UX/UI curriculum and tech company placements.',
            ranking: '#15 in Design (NIRF)',
            campus: '8 acres'
        }
    ],

    'digital-marketer': [
        {
            name: 'IIMI Delhi',
            location: 'Delhi, India',
            placement: '96%',
            avgPackage: '₹18 LPA',
            highestPackage: '₹52 LPA',
            tier: 'Tier 1',
            specialization: 'Digital Marketing & MBA',
            whyMatch: 'Premier marketing management institute with strong digital marketing focus.',
            ranking: '#12 in Management (NIRF)',
            campus: '35 acres'
        },
        {
            name: 'IIM Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '97%',
            avgPackage: '₹21 LPA',
            highestPackage: '₹58 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Marketing',
            whyMatch: 'Top management institute with excellent digital marketing program and placements.',
            ranking: '#1 in Management (NIRF)',
            campus: '64 acres'
        },
        {
            name: 'Christ University - Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '88%',
            avgPackage: '₹8.5 LPA',
            highestPackage: '₹28 LPA',
            tier: 'Tier 2',
            specialization: 'Digital Marketing & MBA',
            whyMatch: 'Strong digital marketing program with good placements in digital agencies.',
            ranking: '#27 in Management (NIRF)',
            campus: '25 acres'
        },
        {
            name: 'Symbiosis Institute - Pune',
            location: 'Pune, Maharashtra',
            placement: '92%',
            avgPackage: '₹12 LPA',
            highestPackage: '₹38 LPA',
            tier: 'Tier 2',
            specialization: 'Digital Marketing & Management',
            whyMatch: 'Established marketing institute with specialized digital marketing courses.',
            ranking: '#18 in Management (NIRF)',
            campus: '45 acres'
        }
    ],

    'business-analyst': [
        {
            name: 'IIT Bombay',
            location: 'Mumbai, Maharashtra',
            placement: '99.2%',
            avgPackage: '₹20.8 LPA',
            highestPackage: '₹68 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Top tech institute with excellent business analyst placements in Fortune 500 companies.',
            ranking: '#2 in India (NIRF)',
            campus: '230 acres'
        },
        {
            name: 'IIT Madras',
            location: 'Chennai, Tamil Nadu',
            placement: '99.5%',
            avgPackage: '₹21.5 LPA',
            highestPackage: '₹72 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Strong CS program with excellent business analytics placements.',
            ranking: '#3 in India (NIRF)',
            campus: '259 acres'
        },
        {
            name: 'IIM Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '97%',
            avgPackage: '₹21 LPA',
            highestPackage: '₹58 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Analytics',
            whyMatch: 'Top management institute with strong analytics and business strategy focus.',
            ranking: '#1 in Management (NIRF)',
            campus: '64 acres'
        },
        {
            name: 'BITS Pilani - Hyderabad Campus',
            location: 'Hyderabad, Telangana',
            placement: '98.5%',
            avgPackage: '₹17.5 LPA',
            highestPackage: '₹55 LPA',
            tier: 'Tier 1',
            specialization: 'Computer Science & Engineering',
            whyMatch: 'Excellent technical background for business analysis with strong placements.',
            ranking: '#10 in India (NIRF)',
            campus: '204 acres'
        }
    ],

    'upsc': [
        {
            name: 'Delhi University - St. Stephen\'s College',
            location: 'Delhi, India',
            placement: '80%',
            avgPackage: 'N/A (Government Exam)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Liberal Arts & General Studies',
            whyMatch: 'Premier college producing UPSC toppers. Strong humanities focus ideal for civil services exam.',
            ranking: '#27 in India (NIRF)',
            campus: '8 acres'
        },
        {
            name: 'Miranda House, Delhi University',
            location: 'Delhi, India',
            placement: '78%',
            avgPackage: 'N/A (Government Exam)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Arts & General Studies',
            whyMatch: 'Consistently produces top UPSC candidates. Excellent for general studies preparation.',
            ranking: '#25 in India (NIRF)',
            campus: '6 acres'
        },
        {
            name: 'Hindu College, Delhi University',
            location: 'Delhi, India',
            placement: '76%',
            avgPackage: 'N/A (Government Exam)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Arts & General Studies',
            whyMatch: 'Strong track record in UPSC with excellent current affairs and humanities faculty.',
            ranking: '#30 in India (NIRF)',
            campus: '5 acres'
        },
        {
            name: 'Stella Maris College - Chennai',
            location: 'Chennai, Tamil Nadu',
            placement: '72%',
            avgPackage: 'N/A (Government Exam)',
            highestPackage: 'N/A',
            tier: 'Tier 2',
            specialization: 'Arts & General Studies',
            whyMatch: 'Known for producing UPSC aspirants. Strong south Indian college for civil services prep.',
            ranking: '#45 in India (NIRF)',
            campus: '7 acres'
        }
    ],

    'banking': [
        {
            name: 'IIM Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '97%',
            avgPackage: '₹21 LPA',
            highestPackage: '₹58 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Finance',
            whyMatch: 'Top institute with strong banking sector placements and finance specialization.',
            ranking: '#1 in Management (NIRF)',
            campus: '64 acres'
        },
        {
            name: 'IIM Ahmedabad',
            location: 'Ahmedabad, Gujarat',
            placement: '98%',
            avgPackage: '₹22 LPA',
            highestPackage: '₹62 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Banking',
            whyMatch: 'Premier institution with excellent banking and finance placements.',
            ranking: '#2 in Management (NIRF)',
            campus: '75 acres'
        },
        {
            name: 'JBIMS Mumbai',
            location: 'Mumbai, Maharashtra',
            placement: '94%',
            avgPackage: '₹16 LPA',
            highestPackage: '₹48 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Finance',
            whyMatch: 'Leading finance management institute with strong banking sector connections.',
            ranking: '#16 in Management (NIRF)',
            campus: '5 acres'
        },
        {
            name: 'IIFT Delhi',
            location: 'Delhi, India',
            placement: '96%',
            avgPackage: '₹18 LPA',
            highestPackage: '₹52 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Finance',
            whyMatch: 'Government business school with strong banking and finance placements.',
            ranking: '#12 in Management (NIRF)',
            campus: '35 acres'
        }
    ],

    'defence': [
        {
            name: 'National Defence Academy - Khadakwasla',
            location: 'Pune, Maharashtra',
            placement: '100%',
            avgPackage: 'N/A (Armed Forces)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Defence & Military Science',
            whyMatch: 'Premiere defence training institute. Direct entry to armed forces. Best preparation for officers.',
            ranking: '#1 in Defence Studies',
            campus: '50 acres'
        },
        {
            name: 'Officers Training Academy - Chennai',
            location: 'Chennai, Tamil Nadu',
            placement: '100%',
            avgPackage: 'N/A (Armed Forces)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Military Science & Defence',
            whyMatch: 'premier officer training academy in South India. Excellent for defence aspirants.',
            ranking: '#2 in Defence Studies',
            campus: '40 acres'
        },
        {
            name: 'Madras Regiment Centre - Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '100%',
            avgPackage: 'N/A (Armed Forces)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Military Training & Defence',
            whyMatch: 'Historic military training center with excellent officer development programs.',
            ranking: '#3 in Defence Studies',
            campus: '35 acres'
        }
    ],

    'school-teacher': [
        {
            name: 'Christ University - Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '88%',
            avgPackage: '₹6.5 LPA',
            highestPackage: '₹18 LPA',
            tier: 'Tier 1',
            specialization: 'B.Ed & Teacher Training',
            whyMatch: 'Premier teacher education institute with strong curriculum and placement support.',
            ranking: '#20 in Education (NIRF)',
            campus: '25 acres'
        },
        {
            name: 'Stella Maris College - Chennai',
            location: 'Chennai, Tamil Nadu',
            placement: '85%',
            avgPackage: '₹5.8 LPA',
            highestPackage: '₹16 LPA',
            tier: 'Tier 1',
            specialization: 'B.Ed & Teacher Training',
            whyMatch: 'Reputed teacher education college in South with excellent TET success rate.',
            ranking: '#25 in Education (NIRF)',
            campus: '7 acres'
        },
        {
            name: 'Panjab University - Dept. of Teacher Education',
            location: 'Chandigarh, India',
            placement: '82%',
            avgPackage: '₹5.5 LPA',
            highestPackage: '₹15 LPA',
            tier: 'Tier 1',
            specialization: 'B.Ed & Teacher Training',
            whyMatch: 'Established teacher training institute with strong academic curriculum.',
            ranking: '#22 in Education (NIRF)',
            campus: '30 acres'
        }
    ],

    'college-lecturer': [
        {
            name: 'IIT Madras',
            location: 'Chennai, Tamil Nadu',
            placement: '98%',
            avgPackage: '₹25 LPA',
            highestPackage: '₹72 LPA',
            tier: 'Tier 1',
            specialization: 'Postgraduate & Research',
            whyMatch: 'Premier institute for higher studies. Direct path to research and academic careers.',
            ranking: '#3 in India (NIRF)',
            campus: '259 acres'
        },
        {
            name: 'University of Hyderabad',
            location: 'Hyderabad, Telangana',
            placement: '90%',
            avgPackage: 'N/A (Research)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Research & Postgraduate Studies',
            whyMatch: 'Excellent research university with strong doctoral programs and faculty positions.',
            ranking: '#31 in India (NIRF)',
            campus: '145 acres'
        },
        {
            name: 'BITS Pilani - Hyderabad Campus',
            location: 'Hyderabad, Telangana',
            placement: '96%',
            avgPackage: '₹18 LPA',
            highestPackage: '₹55 LPA',
            tier: 'Tier 1',
            specialization: 'Postgraduate & Research',
            whyMatch: 'Strong postgraduate programs with excellent research and academic career track.',
            ranking: '#10 in India (NIRF)',
            campus: '204 acres'
        }
    ],

    'graphic-designer': [
        {
            name: 'NID Ahmedabad',
            location: 'Ahmedabad, Gujarat',
            placement: '95%',
            avgPackage: '₹10.2 LPA',
            highestPackage: '₹35 LPA',
            tier: 'Tier 1',
            specialization: 'Graphic Design & Visual Communication',
            whyMatch: 'India\'s top design institute with world-class graphic design program.',
            ranking: '#1 in Design (NIRF)',
            campus: '13 acres'
        },
        {
            name: 'SAIC Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '92%',
            avgPackage: '₹9.8 LPA',
            highestPackage: '₹33 LPA',
            tier: 'Tier 2',
            specialization: 'Graphic & Visual Design',
            whyMatch: 'Strong design school with excellent graphic design curriculum and placements.',
            ranking: '#15 in Design (NIRF)',
            campus: '8 acres'
        },
        {
            name: 'Srishti Manipal Institute - Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '88%',
            avgPackage: '₹8.5 LPA',
            highestPackage: '₹28 LPA',
            tier: 'Tier 2',
            specialization: 'Design & Digital Media',
            whyMatch: 'Creative institute with focus on graphic and digital design specialization.',
            ranking: '#18 in Design (NIRF)',
            campus: '20 acres'
        },
        {
            name: 'IIAD Delhi',
            location: 'Delhi, India',
            placement: '90%',
            avgPackage: '₹9.2 LPA',
            highestPackage: '₹32 LPA',
            tier: 'Tier 2',
            specialization: 'Design & Communication',
            whyMatch: 'Established design school with excellent graphic design program.',
            ranking: '#20 in Design (NIRF)',
            campus: '6 acres'
        }
    ],

    'entrepreneur': [
        {
            name: 'IIM Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '97%',
            avgPackage: '₹21 LPA',
            highestPackage: '₹58 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Entrepreneurship',
            whyMatch: 'Top management institute with strong entrepreneurship program and startup incubation.',
            ranking: '#1 in Management (NIRF)',
            campus: '64 acres'
        },
        {
            name: 'IIT Madras - IITM Pravartak',
            location: 'Chennai, Tamil Nadu',
            placement: 'N/A',
            avgPackage: 'N/A (Startup Focus)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Technology Entrepreneurship',
            whyMatch: 'Premier tech incubation center with strong founder network and mentorship.',
            ranking: '#1 in Startups',
            campus: '259 acres'
        },
        {
            name: 'NASSCOM CoE - Bangalore',
            location: 'Bangalore, Karnataka',
            placement: 'N/A',
            avgPackage: 'N/A (Startup Focus)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Tech Startup Incubation',
            whyMatch: 'Leading tech startup hub with excellent mentorship and funding connections.',
            ranking: '#2 in Startup Ecosystem',
            campus: '15 acres'
        },
        {
            name: 'T-Hub Hyderabad',
            location: 'Hyderabad, Telangana',
            placement: 'N/A',
            avgPackage: 'N/A (Startup Focus)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Innovation & Entrepreneurship',
            whyMatch: 'Largest startup incubator in Asia with excellent ecosystem for founders.',
            ranking: '#3 in Startup Ecosystem',
            campus: '40 acres'
        }
    ],

    'hr-manager': [
        {
            name: 'IIM Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '97%',
            avgPackage: '₹21 LPA',
            highestPackage: '₹58 LPA',
            tier: 'Tier 1',
            specialization: 'Management & HR',
            whyMatch: 'Top management institute with excellent HR management specialization.',
            ranking: '#1 in Management (NIRF)',
            campus: '64 acres'
        },
        {
            name: 'IIMI Delhi',
            location: 'Delhi, India',
            placement: '96%',
            avgPackage: '₹18 LPA',
            highestPackage: '₹52 LPA',
            tier: 'Tier 1',
            specialization: 'Management & HR',
            whyMatch: 'Premier institute with strong HR and organizational development programs.',
            ranking: '#12 in Management (NIRF)',
            campus: '35 acres'
        },
        {
            name: 'XLRI Jamshedpur',
            location: 'Jamshedpur, Jharkhand',
            placement: '95%',
            avgPackage: '₹20 LPA',
            highestPackage: '₹54 LPA',
            tier: 'Tier 1',
            specialization: 'HR Management & Organisational Behaviour',
            whyMatch: 'Specialized HR management institute with excellent placements in HR roles.',
            ranking: '#9 in Management (NIRF)',
            campus: '55 acres'
        }
    ],

    'marketing-manager': [
        {
            name: 'IIM Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '97%',
            avgPackage: '₹21 LPA',
            highestPackage: '₹58 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Marketing',
            whyMatch: 'Premier institute with top-tier marketing management program.',
            ranking: '#1 in Management (NIRF)',
            campus: '64 acres'
        },
        {
            name: 'IIMI Delhi',
            location: 'Delhi, India',
            placement: '96%',
            avgPackage: '₹18 LPA',
            highestPackage: '₹52 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Marketing',
            whyMatch: 'Strong marketing management program with excellent placements.',
            ranking: '#12 in Management (NIRF)',
            campus: '35 acres'
        },
        {
            name: 'SPJAIN School of Management - Mumbai',
            location: 'Mumbai, Maharashtra',
            placement: '92%',
            avgPackage: '₹14 LPA',
            highestPackage: '₹42 LPA',
            tier: 'Tier 1',
            specialization: 'Management & Marketing',
            whyMatch: 'Well-respected management school with strong marketing specialization.',
            ranking: '#20 in Management (NIRF)',
            campus: '10 acres'
        }
    ],

    'content-creator': [
        {
            name: 'IIAD Delhi',
            location: 'Delhi, India',
            placement: '90%',
            avgPackage: '₹9.2 LPA',
            highestPackage: '₹32 LPA',
            tier: 'Tier 2',
            specialization: 'Design & Digital Media',
            whyMatch: 'Design school with strong digital media and content creation focus.',
            ranking: '#20 in Design (NIRF)',
            campus: '6 acres'
        },
        {
            name: 'Srishti Manipal Institute - Bangalore',
            location: 'Bangalore, Karnataka',
            placement: '88%',
            avgPackage: '₹8.5 LPA',
            highestPackage: '₹28 LPA',
            tier: 'Tier 2',
            specialization: 'Media & Content Creation',
            whyMatch: 'Creative institute with excellent digital content and media programs.',
            ranking: '#18 in Design (NIRF)',
            campus: '20 acres'
        },
        {
            name: 'FLAME University - Pune',
            location: 'Pune, Maharashtra',
            placement: '89%',
            avgPackage: '₹11 LPA',
            highestPackage: '₹36 LPA',
            tier: 'Tier 2',
            specialization: 'Media Studies & Communications',
            whyMatch: 'Strong media and communication school with focus on digital content.',
            ranking: '#31 in Liberal Arts (NIRF)',
            campus: '20 acres'
        }
    ],

    'lawyer-advocate': [
        {
            name: 'National Law School of India University (NLSIU)',
            website: 'https://www.nls.ac.in/',
            location: 'Bengaluru, Karnataka',
            placement: '93%',
            avgPackage: 'Rs 16 LPA',
            highestPackage: 'Rs 32 LPA',
            tier: 'Tier 1',
            specialization: 'Law & Legal Studies',
            whyMatch: 'Top-ranked law school with excellent litigation and corporate law outcomes.',
            ranking: '#1 in Law (NIRF)',
            campus: '23 acres'
        },
        {
            name: 'NALSAR University of Law',
            website: 'https://www.nalsar.ac.in/',
            location: 'Hyderabad, Telangana',
            placement: '90%',
            avgPackage: 'Rs 14 LPA',
            highestPackage: 'Rs 28 LPA',
            tier: 'Tier 1',
            specialization: 'Law, Policy & Judiciary',
            whyMatch: 'Strong legal research and court-focused training with national reputation.',
            ranking: '#3 in Law (NIRF)',
            campus: '55 acres'
        },
        {
            name: 'School of Excellence in Law, TNDALU',
            website: 'https://tndalu.ac.in/',
            location: 'Chennai, Tamil Nadu',
            placement: '78%',
            avgPackage: 'Rs 7.5 LPA',
            highestPackage: 'Rs 16 LPA',
            tier: 'Tier 2',
            specialization: 'Litigation & Constitutional Law',
            whyMatch: 'Strong pathway for Tamil Nadu judiciary and litigation preparation.',
            ranking: '#17 in Law (NIRF)',
            campus: '20 acres'
        }
    ],

    'judicial-services': [
        {
            name: 'Tamil Nadu Dr. Ambedkar Law University (TNDALU)',
            website: 'https://tndalu.ac.in/',
            location: 'Chennai, Tamil Nadu',
            placement: 'N/A',
            avgPackage: 'N/A (Judiciary Focus)',
            highestPackage: 'N/A',
            tier: 'Tier 2',
            specialization: 'Judicial Exam Preparation',
            whyMatch: 'Strong legal foundation and direct relevance for state judicial service aspirants.',
            ranking: '#17 in Law (NIRF)',
            campus: '20 acres'
        },
        {
            name: 'NALSAR University of Law',
            website: 'https://www.nalsar.ac.in/',
            location: 'Hyderabad, Telangana',
            placement: 'N/A',
            avgPackage: 'N/A (Judiciary Focus)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Constitutional & Procedural Law',
            whyMatch: 'Excellent academic rigor for civil, criminal, and procedural law preparation.',
            ranking: '#3 in Law (NIRF)',
            campus: '55 acres'
        },
        {
            name: 'NLSIU Bengaluru',
            website: 'https://www.nls.ac.in/',
            location: 'Bengaluru, Karnataka',
            placement: 'N/A',
            avgPackage: 'N/A (Judiciary Focus)',
            highestPackage: 'N/A',
            tier: 'Tier 1',
            specialization: 'Advanced Legal Reasoning',
            whyMatch: 'Premier legal institution with strong environment for judicial exam preparation.',
            ranking: '#1 in Law (NIRF)',
            campus: '23 acres'
        }
    ]
};

const collegeFallbackMap = {
    tnpsc: ['upsc', 'banking'],
    ssc: ['upsc', 'banking'],
    railway: ['upsc', 'defence'],
    'cloud-engineer': ['software-developer', 'cybersecurity']
};

const categoryFallbackMap = {
    'Government & Competitive Exams': ['upsc', 'banking', 'defence'],
    'Private & Skill-Based Careers': ['software-developer', 'business-analyst'],
    'Higher Studies & Academic Paths': ['college-lecturer', 'school-teacher'],
    'Alternative & Emerging Careers': ['entrepreneur', 'content-creator'],
    'Law & Judiciary Careers': ['lawyer-advocate', 'judicial-services']
};

function resolveCollegesForCareer(careerKey) {
    const direct = collegesDatabase[careerKey];
    if (Array.isArray(direct) && direct.length > 0) {
        return { colleges: direct, sourceCareerKey: careerKey, viaFallback: false };
    }

    const explicitFallbacks = collegeFallbackMap[careerKey] || [];
    for (const fallbackKey of explicitFallbacks) {
        const fallbackColleges = collegesDatabase[fallbackKey];
        if (Array.isArray(fallbackColleges) && fallbackColleges.length > 0) {
            return { colleges: fallbackColleges, sourceCareerKey: fallbackKey, viaFallback: true };
        }
    }

    const career = careerDatabase[careerKey];
    const categoryFallbacks = (career && categoryFallbackMap[career.category]) || [];
    for (const fallbackKey of categoryFallbacks) {
        const fallbackColleges = collegesDatabase[fallbackKey];
        if (Array.isArray(fallbackColleges) && fallbackColleges.length > 0) {
            return { colleges: fallbackColleges, sourceCareerKey: fallbackKey, viaFallback: true };
        }
    }

    return { colleges: [], sourceCareerKey: '', viaFallback: false };
}

// ============================================
// LOAD CAREER DETAILS
// ============================================

function loadCareerDetails() {
    const career = careerDatabase[dashboardData.selectedCareer];
    
    if (!career) {
        // Handle unknown career
        document.getElementById('careerName').textContent = 'Career Not Found';
        alert('Selected career information not found. Please go back.');
        window.location.href = 'career-suggestions.html';
        return;
    }
    
    dashboardData.careerDetails = career;
    
    // Display career information
    document.getElementById('careerName').textContent = career.title;
    document.getElementById('careerCategory').textContent = career.category;
    document.getElementById('careerDescription').textContent = career.description;
    document.getElementById('careerEntryPath').textContent = career.entryPath;
    document.getElementById('careerPrepTime').textContent = career.prepTime + ' Term';
    document.getElementById('careerSecurity').textContent = career.jobSecurity;
    document.getElementById('collegeCareerFilter').textContent = career.title;
    document.getElementById('motivationMessage').textContent = career.motivation;
    
    // Set badges
    const typeBadge = document.getElementById('careerTypeBadge');
    typeBadge.textContent = career.categoryBadge;
    typeBadge.className = `badge ${career.categoryBadge.toLowerCase()}`;
    
    const salaryBadge = document.getElementById('careerSalaryBadge');
    salaryBadge.textContent = career.salaryRange;
    
    // Display skills
    displaySkills(career.skills);
    
    // Display learning phases
    document.getElementById('phase1Desc').textContent = career.phase1;
    document.getElementById('phase2Desc').textContent = career.phase2;
    document.getElementById('phase3Desc').textContent = career.phase3;

    // Display related careers (if available)
    displayRelatedCareers(career.relatedCareers || []);
}

// ============================================
// DISPLAY SKILLS
// ============================================

function displaySkills(skills) {
    const container = document.getElementById('skillsContainer');
    container.innerHTML = '';
    
    skills.forEach(skill => {
        const badge = document.createElement('span');
        badge.className = 'skill-badge';
        badge.textContent = skill;
        container.appendChild(badge);
    });
}

function getVisibleNoticesForStudent() {
    const notices = JSON.parse(localStorage.getItem('adminNotices') || '[]');
    if (!Array.isArray(notices)) return [];

    return notices
        .filter((notice) => {
            const target = (notice.targetAudience || 'all').toLowerCase();
            return target === 'all' || target === (dashboardData.selectedCareer || '').toLowerCase();
        })
        .sort((a, b) => new Date(b.datePosted).getTime() - new Date(a.datePosted).getTime())
        .slice(0, 6);
}

function formatNoticeDate(dateValue) {
    if (!dateValue) return '';
    const date = new Date(dateValue);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function displayStudentNotices() {
    const container = document.getElementById('studentNoticesContainer');
    if (!container) return;

    const notices = getVisibleNoticesForStudent();
    container.innerHTML = '';

    if (notices.length === 0) {
        container.innerHTML = '<p class="no-notices-message">No notices available for your current career path.</p>';
        return;
    }

    notices.forEach((notice) => {
        const card = document.createElement('article');
        card.className = 'student-notice-card';

        const targetText = (notice.targetAudience || 'all') === 'all'
            ? 'All students'
            : 'Career specific';

        card.innerHTML = `
            <div class="student-notice-meta">
                <span class="student-notice-target">${targetText}</span>
                <span class="student-notice-date">${formatNoticeDate(notice.datePosted)}</span>
            </div>
            <h4>${notice.title}</h4>
            <p>${notice.description}</p>
            <p class="student-notice-suggestion"><strong>Suggestion:</strong> ${notice.careerSuggestion || 'General guidance'}</p>
        `;

        container.appendChild(card);
    });
}

// ============================================
// DISPLAY RELEVANT COLLEGES
// ============================================

function displayRelevantColleges() {
    const { colleges, sourceCareerKey, viaFallback } = resolveCollegesForCareer(dashboardData.selectedCareer);
    const container = document.getElementById('collegesContainer');
    
    if (!colleges || colleges.length === 0) {
        container.innerHTML = `
            <div class="no-colleges">
                <p>Colleges database for this career is being updated. Check back soon!</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = '';

    if (viaFallback && sourceCareerKey && careerDatabase[sourceCareerKey]) {
        const fallbackNote = document.createElement('p');
        fallbackNote.className = 'college-fallback-note';
        fallbackNote.textContent = `Showing related colleges based on ${careerDatabase[sourceCareerKey].title}.`;
        container.appendChild(fallbackNote);
    }
    
    colleges.forEach((college, index) => {
        const card = createCollegeCard(college, index + 1);
        container.appendChild(card);
    });
}

function createCollegeCard(college, rank) {
    const card = document.createElement('div');
    card.className = 'college-card';
    if (rank === 1) card.classList.add('featured');
    
    // make the card clickable; open college website or fallback to search
    const destination = college.website || `https://www.google.com/search?q=${encodeURIComponent(college.name)}`;
    card.style.cursor = 'pointer';
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Open details for ${college.name}`);
    card.addEventListener('click', () => {
        window.open(destination, '_blank');
    });
    card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            window.open(destination, '_blank');
        }
    });
    
    const rankBadge = rank <= 3 ? `Top ${rank}` : `#${rank}`;
    
    card.innerHTML = `
        <div class="college-rank">${rankBadge}</div>
        
        <div class="college-header">
            <h4 class="college-name">${college.name}</h4>
            <span class="college-tier">${college.tier}</span>
        </div>
        
        <div class="college-location">
            ${college.location}
        </div>
        
        <div class="college-specialization">
            <strong>Specialization:</strong> ${college.specialization}
        </div>
        
        <div class="college-stats">
            <div class="stat">
                <span class="stat-label">Placement</span>
                <span class="stat-value">${college.placement}</span>
            </div>
            <div class="stat">
                <span class="stat-label">Avg Package</span>
                <span class="stat-value">${college.avgPackage}</span>
            </div>
            <div class="stat">
                <span class="stat-label">Highest</span>
                <span class="stat-value">${college.highestPackage}</span>
            </div>
        </div>
        
        <div class="college-why">
            <p><strong>Why it suits you:</strong> ${college.whyMatch}</p>
        </div>
        
        <div class="college-footer">
            <span class="college-ranking">${college.ranking}</span>
            <span class="college-campus">Campus: ${college.campus}</span>
        </div>
    `;
    
    return card;
}

// ============================================
// DISPLAY RELATED CAREERS
// ============================================

function displayRelatedCareers(relatedCareerKeys) {
    const section = document.getElementById('alternativeSection');
    const container = document.getElementById('alternativeCareersContainer');

    if (!section || !container) return;

    if (!Array.isArray(relatedCareerKeys) || relatedCareerKeys.length === 0) {
        section.classList.add('hidden');
        container.innerHTML = '';
        return;
    }

    const relatedCareers = relatedCareerKeys
        .map((careerKey) => ({ key: careerKey, career: careerDatabase[careerKey] }))
        .filter((item) => Boolean(item.career))
        .slice(0, 3);

    if (relatedCareers.length === 0) {
        section.classList.add('hidden');
        container.innerHTML = '';
        return;
    }

    section.classList.remove('hidden');
    container.innerHTML = '';

    relatedCareers.forEach(({ key, career }) => {
        const card = document.createElement('article');
        card.className = 'nextstep-card';
        card.innerHTML = `
            <h4>${career.title}</h4>
            <p>${career.description}</p>
            <p><strong>Entry:</strong> ${career.entryPath}</p>
            <p><strong>Prep:</strong> ${career.prepTime}</p>
        `;

        card.style.cursor = 'pointer';
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.setAttribute('aria-label', `Switch to ${career.title}`);

        const switchCareer = () => {
            localStorage.setItem('selectedCareer', key);
            window.location.reload();
        };

        card.addEventListener('click', switchCareer);
        card.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                switchCareer();
            }
        });

        container.appendChild(card);
    });
}

// ============================================
// EVENT LISTENERS
// ============================================

function setupEventListeners() {
    // Start Learning Button
    document.getElementById('startLearningBtn').addEventListener('click', () => {
        window.location.href = 'learning-page.html';
    });
    
    // Download Roadmap Button
    document.getElementById('downloadRoadmapBtn').addEventListener('click', downloadRoadmap);
    
    // Change Career Button
    document.getElementById('changeCareerBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to change your career choice?')) {
            localStorage.removeItem('selectedCareer');
            window.location.href = 'career-suggestions.html';
        }
    });
    
    // Logout Button
    document.getElementById('logoutBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to logout?')) {
            localStorage.clear();
            window.location.href = 'index.html';
        }
    });
}

// ============================================
// DOWNLOAD ROADMAP
// ============================================

function downloadRoadmap() {
    const career = dashboardData.careerDetails;
    const studentName = dashboardData.studentName;
    
    let roadmapContent = `CAREER LEARNING ROADMAP
========================

Student: ${studentName}
Career Path: ${career.title}
Date Generated: ${new Date().toLocaleDateString()}

---

CAREER OVERVIEW
${career.description}

ENTRY PATH: ${career.entryPath}
PREPARATION TIME: ${career.prepTime}
JOB SECURITY: ${career.jobSecurity}
SALARY RANGE: ${career.salaryRange}

KEY SKILLS TO DEVELOP:
${career.skills.map((skill, i) => `${i + 1}. ${skill}`).join('\n')}

LEARNING ROADMAP
================

PHASE 1: FOUNDATION
${career.phase1}

PHASE 2: SPECIALIZATION
${career.phase2}

PHASE 3: MASTERY
${career.phase3}

NEXT STEPS:
1. Research the recommended colleges in your dashboard
2. Start with fundamental courses
3. Build projects and hands-on experience
4. Network with professionals in the field
5. Continuously update your skills

Good Luck!
Generated by LearnRoute - Guiding Your Career
`;
    
    // Create download file
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(roadmapContent));
    element.setAttribute('download', `${studentName}_${career.title}_Roadmap.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
}
