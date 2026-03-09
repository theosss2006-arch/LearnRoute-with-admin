// Learning Page - Career-Based Learning Path with Evaluation Test

// Career Database with Test Questions
const careerDatabase = {
    'upsc': {
        title: 'UPSC (IAS, IPS, IFS)',
        description: 'Union Public Service Commission - Prestigious government positions',
        skills: ['Constitutional Knowledge', 'Analytical Thinking', 'Current Affairs', 'Writing Skills', 'Leadership'],
        roadmap: [
            {
                phase: 'Foundation Building',
                description: 'Study Indian Constitution, basic history, and geography fundamentals'
            },
            {
                phase: 'Intermediate Level',
                description: 'In-depth study of politics, economics, and international relations'
            },
            {
                phase: 'Advanced Preparation',
                description: 'Mock tests, optional subjects, and essay writing practice'
            },
            {
                phase: 'Interview Preparation',
                description: 'Personality development, current affairs updates, and mock interviews'
            }
        ],
        questions: [
            {
                question: 'What is the main objective of the UPSC Civil Services Exam?',
                options: [
                    'To select officers for running government administration',
                    'To promote education in India',
                    'To test mathematical skills',
                    'To provide commercial training'
                ],
                correct: 0,
                explanation: 'The UPSC Civil Services Exam aims to recruit the best officers for government administration at all levels.'
            },
            {
                question: 'How many stages does the UPSC Civil Services Exam have?',
                options: ['2 stages', '3 stages', '4 stages', '5 stages'],
                correct: 1,
                explanation: 'The exam has 3 stages: Preliminary Exam (written), Main Exam (written), and Interview (personality test).'
            },
            {
                question: 'Which subject is NOT compulsory in UPSC Mains?',
                options: ['General Studies', 'Optional Subject', 'English', 'All are compulsory'],
                correct: 1,
                explanation: 'Optional subject is optional; students choose from a list like History, Science, Engineering, etc.'
            },
            {
                question: 'What is the maximum age limit for UPSC Civil Services Exam?',
                options: ['32 years', '35 years', '40 years', '45 years'],
                correct: 1,
                explanation: 'The maximum age limit is generally 32 years for General candidates, with relaxations for SC/ST/OBC.'
            },
            {
                question: 'Which quality is most essential for an IAS officer?',
                options: ['Business acumen', 'Integrity and public service commitment', 'Athletic ability', 'Technical expertise'],
                correct: 1,
                explanation: 'An IAS officer must have high integrity and commitment to public service above all else.'
            }
        ]
    },
    'software-developer': {
        title: 'Software Developer',
        description: 'Design and develop software applications - high demand, competitive salaries',
        skills: ['Data Structures', 'Algorithm Design', 'Problem Solving', 'Programming Languages', 'System Design'],
        roadmap: [
            {
                phase: 'Programming Basics',
                description: 'Learn fundamentals of at least one programming language (Python, Java, C++)'
            },
            {
                phase: 'Data Structures & Algorithms',
                description: 'Master arrays, linked lists, trees, graphs, and sorting techniques'
            },
            {
                phase: 'Core Development Skills',
                description: 'Learn frameworks, databases, APIs, and version control systems'
            },
            {
                phase: 'Project Building & Interview Prep',
                description: 'Create portfolio projects and practice coding interviews'
            }
        ],
        questions: [
            {
                question: 'What is the time complexity of binary search?',
                options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
                correct: 1,
                explanation: 'Binary search has O(log n) time complexity because it divides the search space in half each time.'
            },
            {
                question: 'Which data structure uses LIFO (Last In First Out) principle?',
                options: ['Queue', 'Stack', 'Array', 'Graph'],
                correct: 1,
                explanation: 'A Stack follows LIFO principle where the last element inserted is the first to be removed.'
            },
            {
                question: 'What does API stand for?',
                options: ['Application Programming Interval', 'Application Programming Interface', 'Advanced Programming Input', 'Application Process Identifier'],
                correct: 1,
                explanation: 'API (Application Programming Interface) is a set of rules for building software applications.'
            },
            {
                question: 'Which of the following is NOT a programming paradigm?',
                options: ['Object-Oriented', 'Functional', 'Procedural', 'Vertical'],
                correct: 3,
                explanation: 'Vertical is not a programming paradigm. OOP, Functional, and Procedural are the main paradigms.'
            },
            {
                question: 'What is the purpose of version control systems like Git?',
                options: ['To compile code', 'To track code changes and manage versions', 'To test applications', 'To deploy websites'],
                correct: 1,
                explanation: 'Git tracks all changes made to code, allowing teams to collaborate and maintain version history.'
            }
        ]
    },
    'web-developer': {
        title: 'Web Developer',
        description: 'Build responsive websites - creative, technical, remote opportunities',
        skills: ['HTML/CSS', 'JavaScript', 'Frontend Frameworks', 'Backend Development', 'Responsive Design'],
        roadmap: [
            {
                phase: 'Web Basics',
                description: 'Master HTML5, CSS3, and responsive design principles'
            },
            {
                phase: 'JavaScript Mastery',
                description: 'Learn JavaScript fundamentals, DOM manipulation, and ES6+ features'
            },
            {
                phase: 'Framework Learning',
                description: 'Learn frameworks like React, Vue, or Angular for modern web development'
            },
            {
                phase: 'Full Stack Development',
                description: 'Learn backend with Node.js, databases, and deploy complete applications'
            }
        ],
        questions: [
            {
                question: 'What does CSS stand for?',
                options: ['Computer Style Sheets', 'Creative Styling Syntax', 'Cascading Style Sheets', 'Central System Styling'],
                correct: 2,
                explanation: 'CSS stands for Cascading Style Sheets, used for styling and layout of web pages.'
            },
            {
                question: 'Which HTML tag is used for the largest heading?',
                options: ['<h6>', '<h3>', '<h1>', '<heading>'],
                correct: 2,
                explanation: '<h1> is the largest heading tag in HTML, used for the most important heading.'
            },
            {
                question: 'What is the primary purpose of JavaScript in web development?',
                options: ['Styling web pages', 'Adding interactivity and dynamic behavior', 'Managing databases', 'Creating servers'],
                correct: 1,
                explanation: 'JavaScript adds interactivity and dynamic behavior to web pages in the browser.'
            },
            {
                question: 'What does responsive design mean?',
                options: ['Websites that respond to user clicks', 'Websites that adapt to different screen sizes', 'Websites with fast loading', 'Websites with animations'],
                correct: 1,
                explanation: 'Responsive design means websites adapt and work well on devices of all sizes - desktop, tablet, mobile.'
            },
            {
                question: 'Which is a popular frontend framework?',
                options: ['Django', 'React', 'Flask', 'Laravel'],
                correct: 1,
                explanation: 'React is a popular JavaScript frontend framework developed by Facebook for building user interfaces.'
            }
        ]
    },
    'data-scientist': {
        title: 'Data Scientist',
        description: 'Analyze data and build machine learning models - high demand, innovative',
        skills: ['Python/R Programming', 'Statistical Analysis', 'Machine Learning', 'Data Visualization', 'Big Data Tools'],
        roadmap: [
            {
                phase: 'Programming Foundation',
                description: 'Learn Python/R, NumPy, Pandas, and data manipulation libraries'
            },
            {
                phase: 'Statistics & Math',
                description: 'Study probability, statistics, linear algebra, and calculus'
            },
            {
                phase: 'Machine Learning',
                description: 'Learn ML algorithms, scikit-learn, and model evaluation techniques'
            },
            {
                phase: 'Advanced Skills',
                description: 'Deep learning, big data tools, cloud platforms, and real-world projects'
            }
        ],
        questions: [
            {
                question: 'What is the primary goal of exploratory data analysis (EDA)?',
                options: ['To clean the data', 'To understand data patterns and relationships', 'To train the model', 'To deploy the model'],
                correct: 1,
                explanation: 'EDA helps understand data patterns, relationships, and identify potential issues before modeling.'
            },
            {
                question: 'Which library is primarily used for data manipulation in Python?',
                options: ['NumPy', 'Pandas', 'Matplotlib', 'Scikit-learn'],
                correct: 1,
                explanation: 'Pandas is the primary library for data manipulation, cleaning, and analysis in Python.'
            },
            {
                question: 'What is overfitting in machine learning?',
                options: ['Model performs well on training data but poorly on test data', 'Model is too simple', 'Model lacks training data', 'Model is too fast'],
                correct: 0,
                explanation: 'Overfitting occurs when a model learns training data too well, including noise, and fails on new data.'
            },
            {
                question: 'Which is NOT a step in the machine learning workflow?',
                options: ['Data Collection', 'Model Training', 'Website Design', 'Model Evaluation'],
                correct: 2,
                explanation: 'Website Design is not part of machine learning workflow. The typical steps are data collection, preparation, training, and evaluation.'
            },
            {
                question: 'What is the purpose of train-test split?',
                options: ['To increase data size', 'To evaluate model performance on unseen data', 'To speed up training', 'To visualize data'],
                correct: 1,
                explanation: 'Train-test split divides data to train the model on one set and evaluate it on unseen test data.'
            }
        ]
    },
    'tnpsc': {
        title: 'TNPSC / State Public Service Commission',
        description: 'State-level competitive exams offering secure government jobs',
        skills: ['State Constitution Knowledge', 'Local History & Culture', 'Vernacular Understanding', 'Administrative Skills', 'Civic Awareness'],
        roadmap: [
            {
                phase: 'State Specific Fundamentals',
                description: 'Study state constitution, history, geography, and administration'
            },
            {
                phase: 'General Subjects',
                description: 'Indian history, politics, economics, and general knowledge'
            },
            {
                phase: 'Preparation Phase',
                description: 'Take mock tests, solve previous year papers, and analyze patterns'
            },
            {
                phase: 'Interview & Personality',
                description: 'Develop communication skills and prepare for interview rounds'
            }
        ],
        questions: [
            {
                question: 'What is the recruitment process of TNPSC?',
                options: ['Only written exam', 'Written exam followed by interview', 'Only interview', 'Written, interview, and medical test'],
                correct: 1,
                explanation: 'TNPSC recruitment involves a written exam followed by a personal interview for qualifying candidates.'
            },
            {
                question: 'Which exam is conducted by TNPSC to recruit Group I officers?',
                options: ['TNPSC Group II', 'TNPSC Civil Services Exam', 'TNPSC Prelims', 'TNPSC Constable Exam'],
                correct: 1,
                explanation: 'TNPSC conducts a Civil Services Exam for recruiting Group I (IAS equivalent) and other cadres.'
            },
            {
                question: 'How many negative marks for wrong answer in TNPSC exam?',
                options: ['0.33 marks', '0.5 marks', '1 mark', 'No negative marking'],
                correct: 0,
                explanation: 'TNPSC has negative marking of 0.33 marks for each wrong answer in their exams.'
            },
            {
                question: 'What is the primary focus of TNPSC exams?',
                options: ['National level governance', 'State-level administration and governance', 'Private sector jobs', 'Technical skills'],
                correct: 1,
                explanation: 'TNPSC focuses on recruiting officers for state-level administration and governance.'
            },
            {
                question: 'Which qualification is mandatory for TNPSC Group I exam?',
                options: ['10th pass', '+2/12th pass', 'Bachelor degree', 'Master degree'],
                correct: 2,
                explanation: 'A bachelor degree from a recognized university is mandatory for TNPSC Group I exam.'
            }
        ]
    },
    'ssc': {
        title: 'SSC (CGL, CHSL, MTS)',
        description: 'Staff Selection Commission exams - well-paying government positions',
        skills: ['Aptitude & Reasoning', 'Quantitative Ability', 'English Language', 'General Awareness', 'Computer Knowledge'],
        roadmap: [
            {
                phase: 'Basics Foundation',
                description: 'Build foundation in quantitative abilities, reasoning, and English'
            },
            {
                phase: 'Subject Mastery',
                description: 'Master areas: Arithmetic, Geometry, Algebra, Logical Reasoning'
            },
            {
                phase: 'Mock Tests & Practice',
                description: 'Attempt previous year papers and take regular mock tests'
            },
            {
                phase: 'Test Taking Strategy',
                description: 'Develop time management and strategy for exam success'
            }
        ],
        questions: [
            {
                question: 'What is the structure of SSC CGL exam?',
                options: ['Single tier', 'Two tiers (Tier I and Tier II)', 'Three tiers', 'Four tiers'],
                correct: 1,
                explanation: 'SSC CGL has two tiers: Tier I (objective type) and Tier II (descriptive type) exams.'
            },
            {
                question: 'How many questions are in SSC CGL Tier I exam?',
                options: ['50 questions', '75 questions', '100 questions', '150 questions'],
                correct: 2,
                explanation: 'SSC CGL Tier I has 100 questions to be solved in 60 minutes.'
            },
            {
                question: 'What is the time limit for SSC CGL Tier I exam?',
                options: ['45 minutes', '60 minutes', '90 minutes', '120 minutes'],
                correct: 1,
                explanation: 'SSC CGL Tier I has a 60-minute duration (1 hour) for 100 questions.'
            },
            {
                question: 'Which is NOT an SSC exam?',
                options: ['SSC CGL', 'SSC CHSL', 'SSC MTS', 'SSC PCS'],
                correct: 3,
                explanation: 'SSC PCS does not exist. SSC conducts CGL, CHSL, MTS, JE, CPO exams.'
            },
            {
                question: 'What is the negative marking in SSC CGL Tier I?',
                options: ['0.25 marks', '0.5 marks', '1 mark', 'No negative marks'],
                correct: 0,
                explanation: 'SSC CGL Tier I has negative marking of 0.25 marks for each wrong answer.'
            }
        ]
    },
    'banking': {
        title: 'Banking Exams (IBPS, SBI PO/Clerk)',
        description: 'Highly sought banking jobs with strong financial packages',
        skills: ['Quantitative Aptitude', 'Reasoning Ability', 'English Proficiency', 'Financial Awareness', 'Computer Literacy'],
        roadmap: [
            {
                phase: 'Quantitative Skills',
                description: 'Learn arithmetic, percentages, ratios, profit-loss, and data interpretation'
            },
            {
                phase: 'Reasoning & Verbal',
                description: 'Master logical reasoning, coding-decoding, and English grammar'
            },
            {
                phase: 'Banking Knowledge',
                description: 'Study banking terms, monetary policy, financial institutions, and regulations'
            },
            {
                phase: 'Full Mock Tests',
                description: 'Take complete mock tests simulating actual exam conditions'
            }
        ],
        questions: [
            {
                question: 'What is the basic difference between PO and Clerk in banking exams?',
                options: ['Same position with different names', 'PO is a managerial position, Clerk is operational', 'PO is clerical, Clerk is managerial', 'No difference'],
                correct: 1,
                explanation: 'PO (Probationary Officer) is a managerial-track position, while Clerk is an operational-level position.'
            },
            {
                question: 'How many stages does SBI PO exam have?',
                options: ['1 stage', '2 stages', '3 stages', '4 stages'],
                correct: 2,
                explanation: 'SBI PO has 3 stages: Preliminary, Main, and Interview.'
            },
            {
                question: 'What is the primary role of RBI in banking?',
                options: ['Provide loans to customers', 'Regulate and control banking system', 'Sell insurance products', 'Manage stock market'],
                correct: 1,
                explanation: 'RBI (Reserve Bank of India) is the central bank that regulates and controls the entire banking system.'
            },
            {
                question: 'What does NEFT stand for?',
                options: ['New Electronic Fund Transfer', 'National Electronic Funds Transfer', 'Network Electronic First Transfer', 'Non-Electronic Funds Transfer'],
                correct: 1,
                explanation: 'NEFT stands for National Electronic Funds Transfer, a system for transferring funds electronically.'
            },
            {
                question: 'Which type of account has the highest interest rate in banks?',
                options: ['Current Account', 'Saving Account', 'Deposit Account', 'Checking Account'],
                correct: 2,
                explanation: 'Deposit/Fixed Deposit Accounts offer the highest interest rates compared to savings or current accounts.'
            }
        ]
    }
};

const MARKS_PER_QUESTION = 5;
const MIN_EVALUATION_QUESTIONS = 20;
const CORE_AREAS = ['reasoning', 'aptitude', 'grammar', 'general-knowledge', 'computer'];
const CAREER_ALIASES = {
    railway: 'upsc',
    defence: 'upsc',
    'cloud-engineer': 'software-developer',
    cybersecurity: 'software-developer',
    'ai-ml-engineer': 'data-scientist',
    'lawyer-advocate': 'upsc',
    'judicial-services': 'upsc',
    entrepreneur: 'banking',
    'digital-marketer': 'web-developer',
    'business-analyst': 'banking'
};

function normalizeQuestions(questions, area = 'domain') {
    return (questions || []).map((question) => ({ ...question, area: question.area || area }));
}

function getCoreSkillQuestionBank(careerTitle) {
    return {
        reasoning: [
            {
                question: `Reasoning: In a ${careerTitle} plan, if all mock tests are timed and today's test was timed, what is true?`,
                options: ['No tests are timed', 'Today\'s test was timed', 'Only final test is timed', 'Timing is optional'],
                correct: 1,
                explanation: 'The direct valid conclusion is that today\'s test was timed.',
                area: 'reasoning'
            },
            {
                question: 'Reasoning: Find the next number: 2, 6, 12, 20, 30, ?',
                options: ['40', '42', '44', '46'],
                correct: 1,
                explanation: 'Pattern is +4, +6, +8, +10, +12, so the next number is 42.',
                area: 'reasoning'
            },
            {
                question: 'Reasoning: If A is taller than B and B is taller than C, who is shortest?',
                options: ['A', 'B', 'C', 'Cannot be determined'],
                correct: 2,
                explanation: 'From A > B > C, C is shortest.',
                area: 'reasoning'
            }
        ],
        aptitude: [
            {
                question: 'Aptitude: A student gets 72 out of 90. Percentage is:',
                options: ['75%', '80%', '82%', '78%'],
                correct: 1,
                explanation: '(72/90) x 100 = 80%.',
                area: 'aptitude'
            },
            {
                question: 'Aptitude: Ratio of study hours Math:English is 3:2. If English is 4 hours, Math is:',
                options: ['5 hours', '6 hours', '7 hours', '8 hours'],
                correct: 1,
                explanation: 'If 2 parts = 4, then 1 part = 2, so 3 parts = 6.',
                area: 'aptitude'
            },
            {
                question: 'Aptitude: Price reduced by 20% from Rs 500. New price is:',
                options: ['Rs 420', 'Rs 400', 'Rs 380', 'Rs 350'],
                correct: 1,
                explanation: '20% of 500 is 100, so reduced price is 400.',
                area: 'aptitude'
            }
        ],
        grammar: [
            {
                question: 'Grammar: Choose the correct sentence.',
                options: ['She go to class daily.', 'She goes to class daily.', 'She going to class daily.', 'She gone to class daily.'],
                correct: 1,
                explanation: 'Singular subject "She" takes "goes".',
                area: 'grammar'
            },
            {
                question: 'Grammar: Fill in the blank: "They _____ completed the assignment."',
                options: ['has', 'have', 'is', 'was'],
                correct: 1,
                explanation: 'Plural subject "They" uses "have".',
                area: 'grammar'
            },
            {
                question: 'Grammar: Identify the correctly punctuated sentence.',
                options: ['Lets learn, practice and improve', 'Let\'s learn, practice, and improve.', 'Lets learn practice and improve.', 'Let\'s learn practice and improve'],
                correct: 1,
                explanation: 'Correct apostrophe and comma usage make option 2 correct.',
                area: 'grammar'
            }
        ],
        'general-knowledge': [
            {
                question: 'General Knowledge: Capital of India is:',
                options: ['Mumbai', 'New Delhi', 'Kolkata', 'Chennai'],
                correct: 1,
                explanation: 'New Delhi is the capital of India.',
                area: 'general-knowledge'
            },
            {
                question: 'General Knowledge: Civil Services Examination is conducted by:',
                options: ['SSC', 'UPSC', 'IBPS', 'NTA'],
                correct: 1,
                explanation: 'UPSC conducts the Civil Services Examination.',
                area: 'general-knowledge'
            },
            {
                question: 'General Knowledge: Constitution of India came into effect in:',
                options: ['1947', '1949', '1950', '1952'],
                correct: 2,
                explanation: 'The Constitution came into effect on 26 January 1950.',
                area: 'general-knowledge'
            }
        ],
        computer: [
            {
                question: `Computer: In ${careerTitle}, why are spreadsheets useful?`,
                options: ['Only for games', 'For organizing and analyzing data', 'They are not useful', 'Only for image editing'],
                correct: 1,
                explanation: 'Spreadsheets help track, analyze, and manage data effectively.',
                area: 'computer'
            },
            {
                question: 'Computer: Shortcut used to copy selected text is:',
                options: ['Ctrl + X', 'Ctrl + C', 'Ctrl + V', 'Ctrl + Z'],
                correct: 1,
                explanation: 'Ctrl + C is used to copy content.',
                area: 'computer'
            },
            {
                question: 'Computer: Which one is an operating system?',
                options: ['Google Chrome', 'Windows 11', 'MS Word', 'Power BI'],
                correct: 1,
                explanation: 'Windows 11 is an operating system.',
                area: 'computer'
            }
        ]
    };
}

function buildEvaluationQuestions(careerInfo) {
    const domainQuestions = normalizeQuestions(careerInfo.questions, 'domain');
    const coreBank = getCoreSkillQuestionBank(careerInfo.title);
    const coreQuestions = [];

    CORE_AREAS.forEach((area) => {
        coreQuestions.push(...normalizeQuestions(coreBank[area], area));
    });

    const combined = [...domainQuestions, ...coreQuestions];
    return combined.slice(0, Math.max(MIN_EVALUATION_QUESTIONS, combined.length));
}

function createEvaluationReadyCareerInfo(baseCareerInfo) {
    return {
        ...baseCareerInfo,
        questions: buildEvaluationQuestions(baseCareerInfo)
    };
}

function formatCareerName(careerKey) {
    return (careerKey || '')
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

function buildFallbackCareerInfo(careerKey) {
    const title = formatCareerName(careerKey);
    return {
        title,
        description: `${title} learning track with fundamentals and evaluation practice.`,
        skills: ['Domain Fundamentals', 'Problem Solving', 'Communication', 'Discipline', 'Computer Basics'],
        roadmap: [
            { phase: 'Foundation', description: 'Understand the career scope and master core basics.' },
            { phase: 'Skill Building', description: 'Practice key skills with structured daily targets.' },
            { phase: 'Mock Practice', description: 'Take mock tests and improve weak areas.' },
            { phase: 'Revision', description: 'Revise mistakes and optimize speed and accuracy.' }
        ],
        questions: []
    };
}

function getCareerInfoForEvaluation(careerKey) {
    if (careerDatabase[careerKey]) {
        return careerDatabase[careerKey];
    }

    const aliasKey = CAREER_ALIASES[careerKey];
    if (aliasKey && careerDatabase[aliasKey]) {
        return {
            ...careerDatabase[aliasKey],
            title: formatCareerName(careerKey),
            description: `${formatCareerName(careerKey)} evaluation aligned with related preparation standards.`
        };
    }

    return buildFallbackCareerInfo(careerKey);
}

let studentData = {
    name: '',
    selectedCareer: '',
    careerInfo: null,
    testAnswers: {},
    testScore: 0
};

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

// Initialize page
window.addEventListener('DOMContentLoaded', function() {
    initializeLearningPage();
});

function initializeLearningPage() {
    // Check token
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
        return;
    }

    // Get career from localStorage
    studentData.selectedCareer = localStorage.getItem('selectedCareer');
    studentData.name = localStorage.getItem('studentName') || 'Learner';

    if (!studentData.selectedCareer) {
        alert('Career information not found. Please select a career first.');
        window.location.href = 'career-suggestions.html';
        return;
    }

    studentData.careerInfo = createEvaluationReadyCareerInfo(getCareerInfoForEvaluation(studentData.selectedCareer));

    // Display career information
    displayCareerInfo();
    displaySkills();
    displayRoadmap();
    displayTestQuestions();
    updateEvaluationMeta();
    setupFormHandlers();
}

function displayCareerInfo() {
    document.getElementById('careerTitle').textContent = studentData.careerInfo.title;
    document.getElementById('careerDescription').textContent = studentData.careerInfo.description;
}

function displaySkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    skillsGrid.innerHTML = '';

    studentData.careerInfo.skills.forEach(skill => {
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        skillItem.textContent = skill;
        skillsGrid.appendChild(skillItem);
    });
}

function displayRoadmap() {
    const roadmapContainer = document.getElementById('roadmapContainer');
    roadmapContainer.innerHTML = '';

    studentData.careerInfo.roadmap.forEach((item, index) => {
        const roadmapItem = document.createElement('div');
        roadmapItem.className = 'roadmap-item';
        roadmapItem.innerHTML = `
            <div class="roadmap-number">${index + 1}</div>
            <div class="roadmap-content">
                <h3>${item.phase}</h3>
                <p>${item.description}</p>
            </div>
        `;
        roadmapContainer.appendChild(roadmapItem);
    });
}

function displayTestQuestions() {
    const questionsContainer = document.getElementById('questionsContainer');
    questionsContainer.innerHTML = '';

    studentData.careerInfo.questions.forEach((question, index) => {
        const questionCard = document.createElement('div');
        questionCard.className = 'question-card';
        questionCard.id = `question-${index}`;

        const questionHeader = `
            <div class="question-header">
                <div class="question-number">${index + 1}</div>
                <div class="question-marks">${MARKS_PER_QUESTION} marks</div>
            </div>
            <div class="question-text">${question.question}</div>
        `;

        const optionsHtml = question.options.map((option, optIndex) => `
            <label class="option-label">
                <input type="radio" name="question-${index}" value="${optIndex}" onchange="updateAnswerProgress()">
                <span class="option-text">${option}</span>
            </label>
        `).join('');

        questionCard.innerHTML = questionHeader + `<div class="options-group">${optionsHtml}</div>`;
        questionsContainer.appendChild(questionCard);
    });
}

function updateAnswerProgress() {
    const totalQuestions = studentData.careerInfo.questions.length;
    const answeredQuestions = document.querySelectorAll('input[type="radio"]:checked').length;
    
    document.getElementById('answeredCount').textContent = answeredQuestions;

    // Update question card styling
    for (let i = 0; i < totalQuestions; i++) {
        const selected = document.querySelector(`input[name="question-${i}"]:checked`);
        const card = document.getElementById(`question-${i}`);
        if (selected) {
            card.classList.add('answered');
        } else {
            card.classList.remove('answered');
        }
    }

    // Enable/disable submit button
    const submitBtn = document.getElementById('submitBtn');
    submitBtn.disabled = answeredQuestions < totalQuestions;
}

function updateEvaluationMeta() {
    const totalQuestions = studentData.careerInfo.questions.length;
    const totalMarks = totalQuestions * MARKS_PER_QUESTION;

    const evaluationTitle = document.getElementById('evaluationTitle');
    const evaluationSubtitle = document.getElementById('evaluationSubtitle');
    const totalQuestionsCount = document.getElementById('totalQuestionsCount');
    const totalMarksElement = document.getElementById('totalMarks');
    const scoreDisplay = document.getElementById('scoreDisplay');

    if (evaluationTitle) {
        evaluationTitle.textContent = `Evaluation Test (${totalMarks} Marks)`;
    }

    if (evaluationSubtitle) {
        evaluationSubtitle.textContent = `Answer all ${totalQuestions} questions to evaluate your readiness. Each question carries ${MARKS_PER_QUESTION} marks.`;
    }

    if (totalQuestionsCount) {
        totalQuestionsCount.textContent = totalQuestions;
    }

    if (totalMarksElement) {
        totalMarksElement.textContent = totalMarks;
    }

    if (scoreDisplay) {
        scoreDisplay.textContent = `0/${totalMarks}`;
    }
}

function setupFormHandlers() {
    const testForm = document.getElementById('testForm');
    
    testForm.addEventListener('submit', function(e) {
        e.preventDefault();
        submitTest();
    });

    testForm.addEventListener('reset', function(e) {
        setTimeout(() => {
            updateAnswerProgress();
            document.getElementById('resultCard').classList.add('hidden');
        }, 0);
    });
}

function submitTest() {
    const totalQuestions = studentData.careerInfo.questions.length;
    let score = 0;

    // Calculate score
    for (let i = 0; i < totalQuestions; i++) {
        const selected = document.querySelector(`input[name="question-${i}"]:checked`);
        if (selected) {
            const selectedAnswer = parseInt(selected.value);
            if (selectedAnswer === studentData.careerInfo.questions[i].correct) {
                score += MARKS_PER_QUESTION;
            }
            studentData.testAnswers[i] = selectedAnswer;
        }
    }

    studentData.testScore = score;
    displayResult(score, totalQuestions);
    scrollToResult();
}

function analyzeSkillAreas(totalQuestions) {
    const stats = {
        reasoning: { correct: 0, total: 0 },
        aptitude: { correct: 0, total: 0 },
        grammar: { correct: 0, total: 0 },
        'general-knowledge': { correct: 0, total: 0 },
        computer: { correct: 0, total: 0 }
    };

    for (let i = 0; i < totalQuestions; i++) {
        const question = studentData.careerInfo.questions[i];
        if (!question || !stats[question.area]) continue;

        stats[question.area].total += 1;
        if (studentData.testAnswers[i] === question.correct) {
            stats[question.area].correct += 1;
        }
    }

    const weakAreas = [];
    Object.entries(stats).forEach(([area, value]) => {
        if (value.total === 0) return;
        const areaPercentage = Math.round((value.correct / value.total) * 100);
        if (areaPercentage < 60) {
            weakAreas.push({ area, ...value, areaPercentage });
        }
    });

    weakAreas.sort((a, b) => a.areaPercentage - b.areaPercentage);
    return weakAreas;
}

function formatAreaLabel(area) {
    const areaLabels = {
        reasoning: 'Reasoning',
        aptitude: 'Aptitude',
        grammar: 'Grammar',
        'general-knowledge': 'General Knowledge',
        computer: 'Computer'
    };
    return areaLabels[area] || area;
}

function renderWeakAreas(weakAreas) {
    const weakAreasContainer = document.getElementById('weakAreas');
    if (!weakAreasContainer) return;

    if (weakAreas.length === 0) {
        weakAreasContainer.innerHTML = '<p class="weak-areas-success">Excellent balance across reasoning, aptitude, grammar, general knowledge, and computer basics.</p>';
        return;
    }

    const rows = weakAreas
        .map((item) => `<li><strong>${formatAreaLabel(item.area)}</strong>: ${item.correct}/${item.total} (${item.areaPercentage}%)</li>`)
        .join('');

    weakAreasContainer.innerHTML = `
        <p class="weak-areas-title">You should improve these areas:</p>
        <ul>${rows}</ul>
    `;
}

function displayResult(score, totalQuestions) {
    const totalMarks = totalQuestions * MARKS_PER_QUESTION;
    const percentage = Math.round((score / totalMarks) * 100);
    const weakAreas = analyzeSkillAreas(totalQuestions);

    // Determine result message and icon
    let resultTitle, resultMessage, resultIcon, resultClass;

    if (percentage >= 80) {
        resultTitle = 'Excellent Performance!';
        resultMessage = `You scored ${score}/${totalMarks} (${percentage}%). Strong preparation for ${studentData.careerInfo.title}. Keep this momentum.`;
        resultIcon = 'OK';
        resultClass = 'success';
    } else if (percentage >= 50) {
        resultTitle = 'Good Attempt!';
        resultMessage = `You scored ${score}/${totalMarks} (${percentage}%). Good progress for ${studentData.careerInfo.title}. Focus your weak sections and retake the test.`;
        resultIcon = 'UP';
        resultClass = 'partial';
    } else {
        resultTitle = 'Keep Learning!';
        resultMessage = `You scored ${score}/${totalMarks} (${percentage}%). This is a good starting point. Work on the weak areas below and you will improve quickly.`;
        resultIcon = 'GO';
        resultClass = 'needs-improvement';
    }

    // Update result card
    const resultCard = document.getElementById('resultCard');
    resultCard.className = `result-card ${resultClass}`;
    resultCard.classList.remove('hidden');

    document.getElementById('resultIcon').textContent = resultIcon;
    document.getElementById('resultTitle').textContent = resultTitle;
    document.getElementById('scoreDisplay').textContent = `${score}/${totalMarks}`;
    document.getElementById('resultMessage').textContent = resultMessage;
    document.getElementById('yourScore').textContent = score;
    document.getElementById('percentageValue').textContent = `${percentage}%`;
    document.getElementById('totalMarks').textContent = totalMarks;
    renderWeakAreas(weakAreas);

    // Animate percentage fill
    const percentageFill = document.getElementById('percentageFill');
    percentageFill.style.width = '0%';
    setTimeout(() => {
        percentageFill.style.width = `${percentage}%`;
        document.getElementById('percentageText').textContent = `${percentage}%`;
    }, 100);
}

function scrollToResult() {
    const resultCard = document.getElementById('resultCard');
    resultCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function goToDashboard() {
    // Save test result to localStorage (optional)
    localStorage.setItem('testScore', studentData.testScore);
    localStorage.setItem('testDate', new Date().toLocaleString());

    const totalQuestions = studentData.careerInfo.questions.length;
    const totalMarks = totalQuestions * MARKS_PER_QUESTION;
    const percentage = totalMarks > 0 ? Math.round((studentData.testScore / totalMarks) * 100) : 0;
    const level = percentage >= 80 ? 'Advanced' : percentage >= 50 ? 'Average' : 'Beginner';

    syncCurrentUserData({
        selectedCareer: studentData.selectedCareer,
        evaluationScore: percentage,
        testScore: studentData.testScore,
        level: level,
        learningProgress: `${percentage}%`,
        lastEvaluationAt: new Date().toISOString()
    });
    
    window.location.href = 'career-dashboard.html';
}

