// Career Suggestions Page - Advanced Matching Algorithm

// ============================================
// SESSION & DATA RETRIEVAL
// ============================================

let studentData = {
    name: '',
    answers: {},
    selectedCareers: []
};

// Retrieve data from storage
function retrieveStudentData() {
    const questionsAnswered = localStorage.getItem('questionsAnswered') || sessionStorage.getItem('questionsAnswered');
    const studentName = localStorage.getItem('studentName') || sessionStorage.getItem('studentName') || 'Learner';
    
    if (questionsAnswered) {
        try {
            studentData.answers = JSON.parse(questionsAnswered);
            studentData.name = studentName;
        } catch (e) {
            console.error('Error parsing student data:', e);
            redirectToQuestionnaire();
            return false;
        }
    } else {
        redirectToQuestionnaire();
        return false;
    }
    
    return true;
}

// Redirect to questionnaire if data is missing
function redirectToQuestionnaire() {
    alert('Please complete the career questionnaire first.');
    window.location.href = 'career-guidance.html';
}

// ============================================
// COMPREHENSIVE CAREER DATABASE WITH MATCHING METADATA
// ============================================

const careerDatabase = {
    // Government Jobs & Competitive Exams
    'upsc': {
        title: 'UPSC (IAS, IPS, IFS)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'Union Public Service Commission - Highly prestigious government positions with excellent job security.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency', 'Communication Skills'],
        entryPath: 'UPSC Civil Services Exam',
        prepTime: 'Long',
        salaryRange: '56,100 - 1,75,900',
        jobSecurity: 'Very High',
        growthPotential: 'Leadership',
        tags: ['government', 'exam-based', 'competitive', 'prestigious', 'security'],
        streams: ['any'],
        priorities: ['security', 'passion'],
        careerInterests: ['government'],
        workPreferences: ['research-analysis'],
        educationLevel: ['higher-secondary', 'undergraduate', 'postgraduate']
    },
    
    'tnpsc': {
        title: 'TNPSC / State Public Service Commission',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'State-level competitive exams offering secure government jobs in administration and services.',
        skills: ['Discipline & Consistency', 'Analytical Skills', 'Communication Skills'],
        entryPath: 'State PSC Exam',
        prepTime: 'Medium',
        salaryRange: '23,000 - 1,10,000',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        tags: ['government', 'exam-based', 'state-level', 'security', 'accessible'],
        streams: ['any'],
        priorities: ['security', 'work-life-balance'],
        careerInterests: ['government'],
        workPreferences: ['desk-job', 'helping-people'],
        educationLevel: ['higher-secondary', 'undergraduate', 'postgraduate']
    },
    
    'ssc': {
        title: 'SSC (CGL, CHSL, MTS)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'Staff Selection Commission exams - highly popular, accessible, and well-paying government positions.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency'],
        entryPath: 'SSC CGL / SSC CHSL / SSC MTS',
        prepTime: 'Short',
        salaryRange: '20,600 - 92,300',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        tags: ['government', 'exam-based', 'accessible', 'security'],
        streams: ['commerce', 'arts-humanities', 'science'],
        priorities: ['security', 'salary'],
        careerInterests: ['government'],
        workPreferences: ['desk-job'],
        educationLevel: ['higher-secondary', 'undergraduate']
    },
    
    'banking': {
        title: 'Banking Exams (IBPS, SBI PO/Clerk)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'Highly sought banking sector jobs with strong financial packages and career growth.',
        skills: ['Analytical Skills', 'Discipline & Consistency', 'Communication Skills'],
        entryPath: 'SBI PO / SBI Clerk / IBPS PO / IBPS Clerk',
        prepTime: 'Short',
        salaryRange: '20,000 - 1,50,000',
        jobSecurity: 'Very High',
        growthPotential: 'High',
        tags: ['government', 'exam-based', 'banking', 'finance', 'security'],
        streams: ['commerce', 'science', 'engineering'],
        priorities: ['salary', 'security'],
        careerInterests: ['government', 'private-sector'],
        workPreferences: ['desk-job'],
        educationLevel: ['undergraduate', 'postgraduate']
    },
    
    'railway': {
        title: 'Railway Recruitment Board (RRB)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'Indian Railways recruitment - large-scale, guaranteed government job security.',
        skills: ['Logical Thinking', 'Discipline & Consistency'],
        entryPath: 'RRB NTPC / RRB Group D / RRB JE',
        prepTime: 'Short',
        salaryRange: '18,000 - 78,900',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        tags: ['government', 'exam-based', 'accessible', 'transportation'],
        streams: ['any'],
        priorities: ['security', 'work-life-balance'],
        careerInterests: ['government'],
        workPreferences: ['field-work', 'desk-job'],
        educationLevel: ['higher-secondary', 'undergraduate']
    },
    
    'defence': {
        title: 'Defence Services (Army, Navy, Air Force)',
        category: 'Government & Competitive Exams',
        categoryBadge: 'Government',
        description: 'National defence through military services - premium prestige and patriotic service.',
        skills: ['Leadership Qualities', 'Discipline & Consistency', 'Logical Thinking'],
        entryPath: 'UPSC CDS / NDA / AFCAT / SSB Interview',
        prepTime: 'Long',
        salaryRange: '56,100 - 2,50,000',
        jobSecurity: 'Very High',
        growthPotential: 'Leadership',
        tags: ['government', 'defence', 'prestigious', 'security', 'patriotic'],
        streams: ['science', 'engineering'],
        priorities: ['security', 'passion'],
        careerInterests: ['government'],
        workPreferences: ['field-work'],
        educationLevel: ['higher-secondary', 'undergraduate']
    },
    
    // Technology & IT Careers
    'software-developer': {
        title: 'Software Developer',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Design and develop software applications - high demand, competitive salaries, continuous learning.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency'],
        entryPath: 'B.Tech / Bootcamp / Self-Taught + Portfolio',
        prepTime: 'Medium',
        salaryRange: '3,00,000 - 25,00,000',
        jobSecurity: 'High',
        growthPotential: 'Very High',
        tags: ['technology', 'skill-based', 'private', 'high-salary', 'growth'],
        streams: ['cs-it', 'engineering'],
        priorities: ['salary', 'passion'],
        careerInterests: ['private-sector', 'startup'],
        workPreferences: ['desk-job', 'creative-flexible'],
        educationLevel: ['undergraduate', 'postgraduate']
    },
    
    'web-developer': {
        title: 'Web Developer',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Build responsive websites - creative + technical, strong job market, remote opportunities.',
        skills: ['Logical Thinking', 'Creativity', 'Communication Skills'],
        entryPath: 'Bootcamp / Self-Taught / Degree + Portfolio',
        prepTime: 'Short',
        salaryRange: '2,50,000 - 20,00,000',
        jobSecurity: 'High',
        growthPotential: 'High',
        tags: ['technology', 'skill-based', 'creative', 'remote', 'flexible'],
        streams: ['cs-it', 'engineering'],
        priorities: ['salary', 'work-life-balance', 'passion'],
        careerInterests: ['private-sector', 'startup'],
        workPreferences: ['desk-job', 'creative-flexible'],
        educationLevel: ['higher-secondary', 'undergraduate', 'postgraduate']
    },
    
    'data-scientist': {
        title: 'Data Scientist',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Extract insights from data using ML/AI - highly paid, cutting-edge technology.',
        skills: ['Analytical Skills', 'Logical Thinking', 'Discipline & Consistency'],
        entryPath: 'B.Tech / M.Tech / Certifications + Projects',
        prepTime: 'Medium',
        salaryRange: '4,00,000 - 30,00,000',
        jobSecurity: 'High',
        growthPotential: 'Very High',
        tags: ['technology', 'ai-ml', 'high-salary', 'research', 'data'],
        streams: ['cs-it', 'science', 'engineering'],
        priorities: ['salary', 'passion'],
        careerInterests: ['private-sector'],
        workPreferences: ['desk-job', 'research-analysis'],
        educationLevel: ['undergraduate', 'postgraduate']
    },
    
    'ai-ml-engineer': {
        title: 'AI / Machine Learning Engineer',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Build intelligent systems with AI/ML - future-focused, innovative, highest salaries.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency'],
        entryPath: 'B.Tech / M.Tech / Certifications + Projects',
        prepTime: 'Long',
        salaryRange: '5,00,000 - 40,00,000',
        jobSecurity: 'Very High',
        growthPotential: 'Very High',
        tags: ['technology', 'ai-ml', 'future', 'high-salary', 'research'],
        streams: ['cs-it', 'science', 'engineering'],
        priorities: ['salary', 'passion'],
        careerInterests: ['private-sector'],
        workPreferences: ['research-analysis', 'desk-job', 'creative-flexible'],
        educationLevel: ['undergraduate', 'postgraduate']
    },
    
    'cybersecurity': {
        title: 'Cyber Security Analyst',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Protect systems from cyber threats - critical importance, premium compensation.',
        skills: ['Logical Thinking', 'Analytical Skills', 'Discipline & Consistency'],
        entryPath: 'B.Tech + CEH / Security+ Certifications',
        prepTime: 'Long',
        salaryRange: '4,00,000 - 25,00,000',
        jobSecurity: 'Very High',
        growthPotential: 'High',
        tags: ['technology', 'security', 'high-salary', 'critical'],
        streams: ['cs-it', 'engineering'],
        priorities: ['salary', 'security', 'passion'],
        careerInterests: ['private-sector'],
        workPreferences: ['desk-job', 'research-analysis'],
        educationLevel: ['undergraduate', 'postgraduate']
    },
    
    'ui-ux-designer': {
        title: 'UI/UX Designer',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Design user interfaces and experiences - creative + technical, high demand.',
        skills: ['Creativity', 'Logical Thinking', 'Communication Skills'],
        entryPath: 'Design Degree / Bootcamp + Portfolio',
        prepTime: 'Short',
        salaryRange: '2,50,000 - 18,00,000',
        jobSecurity: 'High',
        growthPotential: 'High',
        tags: ['creative', 'design', 'skill-based', 'remote', 'flexible'],
        streams: ['any'],
        priorities: ['passion', 'work-life-balance'],
        careerInterests: ['private-sector', 'startup', 'creative'],
        workPreferences: ['desk-job', 'creative-flexible'],
        educationLevel: ['undergraduate', 'postgraduate']
    },
    
    'digital-marketer': {
        title: 'Digital Marketing Specialist',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Market products/services online - creative strategies, measurable results.',
        skills: ['Creativity', 'Analytical Skills', 'Communication Skills'],
        entryPath: 'Degree + Certifications + Portfolio',
        prepTime: 'Short',
        salaryRange: '2,00,000 - 15,00,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        tags: ['marketing', 'creative', 'business', 'remote', 'flexible'],
        streams: ['commerce', 'arts-humanities'],
        priorities: ['salary', 'passion'],
        careerInterests: ['private-sector', 'startup', 'creative'],
        workPreferences: ['desk-job', 'creative-flexible'],
        educationLevel: ['undergraduate', 'postgraduate']
    },
    
    'business-analyst': {
        title: 'Business Analyst',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Bridge business and technology - analyze processes, recommend improvements.',
        skills: ['Analytical Skills', 'Communication Skills', 'Leadership Qualities'],
        entryPath: 'B.Tech / BBA + Experience',
        prepTime: 'Medium',
        salaryRange: '3,50,000 - 20,00,000',
        jobSecurity: 'High',
        growthPotential: 'High',
        tags: ['business', 'consulting', 'analytical', 'problem-solving'],
        streams: ['cs-it', 'commerce', 'engineering'],
        priorities: ['salary', 'passion'],
        careerInterests: ['private-sector'],
        workPreferences: ['desk-job', 'research-analysis'],
        educationLevel: ['undergraduate', 'postgraduate']
    },

    // Law & Judiciary Careers
    'lawyer-advocate': {
        title: 'Lawyer / Advocate',
        category: 'Law & Judiciary Careers',
        categoryBadge: 'Private',
        description: 'Represent clients in courts and provide legal advice - respected profession with strong growth potential.',
        skills: ['Communication Skills', 'Analytical Skills', 'Leadership Qualities'],
        entryPath: '5-Year LLB / 3-Year LLB + Bar Council Enrollment',
        prepTime: 'Long',
        salaryRange: '2,50,000 - 25,00,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        tags: ['law', 'judiciary', 'legal', 'advocacy', 'court'],
        streams: ['law', 'arts-humanities', 'commerce', 'any'],
        priorities: ['passion', 'salary', 'social-service'],
        careerInterests: ['private-sector', 'government'],
        workPreferences: ['desk-job', 'helping-people', 'research-analysis'],
        educationLevel: ['higher-secondary', 'undergraduate', 'postgraduate']
    },

    'judicial-services': {
        title: 'Judicial Services (Judge / Magistrate)',
        category: 'Law & Judiciary Careers',
        categoryBadge: 'Government',
        description: 'Serve in judiciary through state judicial service exams - high respect, stability, and public impact.',
        skills: ['Analytical Skills', 'Discipline & Consistency', 'Communication Skills'],
        entryPath: 'LLB + State Judicial Service Exam',
        prepTime: 'Long',
        salaryRange: '7,00,000 - 18,00,000',
        jobSecurity: 'Very High',
        growthPotential: 'Leadership',
        tags: ['law', 'judiciary', 'government', 'exam-based', 'legal'],
        streams: ['law', 'arts-humanities', 'commerce', 'any'],
        priorities: ['security', 'social-service', 'passion'],
        careerInterests: ['government'],
        workPreferences: ['research-analysis', 'helping-people', 'desk-job'],
        educationLevel: ['undergraduate', 'postgraduate']
    },
    
    // Higher Studies & Academic Paths
    'college-lecturer': {
        title: 'College Lecturer / Professor',
        category: 'Higher Studies & Academic Paths',
        categoryBadge: 'Government/Private',
        description: 'Teach at higher education level with research opportunities.',
        skills: ['Communication Skills', 'Analytical Skills', 'Leadership Qualities'],
        entryPath: 'M.Tech/M.Sc + NET + PhD',
        prepTime: 'Long',
        salaryRange: '36,000 - 1,40,000',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        tags: ['academics', 'teaching', 'research', 'security', 'government'],
        streams: ['any'],
        priorities: ['security', 'passion'],
        careerInterests: ['teaching', 'government'],
        workPreferences: ['teaching', 'research-analysis'],
        educationLevel: ['postgraduate']
    },
    
    'academic-researcher': {
        title: 'Academic Researcher',
        category: 'Higher Studies & Academic Paths',
        categoryBadge: 'Government',
        description: 'Conduct research in universities/institutes - contribute to knowledge.',
        skills: ['Analytical Skills', 'Discipline & Consistency', 'Logical Thinking'],
        entryPath: 'PhD + Research Fellowship',
        prepTime: 'Long',
        salaryRange: '25,000 - 1,20,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        tags: ['academics', 'research', 'science', 'innovation'],
        streams: ['science', 'engineering', 'cs-it'],
        priorities: ['passion', 'social-service'],
        careerInterests: ['teaching', 'government'],
        workPreferences: ['research-analysis'],
        educationLevel: ['postgraduate']
    },
    
    'online-educator': {
        title: 'Online Educator / Course Creator',
        category: 'Higher Studies & Academic Paths',
        categoryBadge: 'Hybrid',
        description: 'Create and teach online courses - flexible schedule, global reach.',
        skills: ['Communication Skills', 'Creativity', 'Discipline & Consistency'],
        entryPath: 'Skill + Course Platform Knowledge',
        prepTime: 'Short',
        salaryRange: '50,000 - 20,00,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        tags: ['teaching', 'creative', 'flexible', 'remote', 'passive-income'],
        streams: ['any'],
        priorities: ['passion', 'work-life-balance'],
        careerInterests: ['teaching', 'creative'],
        workPreferences: ['creative-flexible', 'desk-job'],
        educationLevel: ['undergraduate', 'postgraduate']
    },
    
    // Alternative & Emerging Careers
    'entrepreneur': {
        title: 'Entrepreneur / Startup Founder',
        category: 'Alternative & Emerging Careers',
        categoryBadge: 'Private',
        description: 'Start your own business/startup - unlimited potential, innovation-driven.',
        skills: ['Leadership Qualities', 'Creativity', 'Discipline & Consistency'],
        entryPath: 'Business Plan + Execution',
        prepTime: 'Variable',
        salaryRange: '0 - Unlimited',
        jobSecurity: 'Low',
        growthPotential: 'Very High',
        tags: ['entrepreneurship', 'startup', 'risk-taking', 'innovation'],
        streams: ['any'],
        priorities: ['passion', 'salary'],
        careerInterests: ['startup'],
        workPreferences: ['creative-flexible'],
        educationLevel: ['any']
    },
    
    'freelancer': {
        title: 'Freelancer / Independent Professional',
        category: 'Alternative & Emerging Careers',
        categoryBadge: 'Hybrid',
        description: 'Work independently on projects - flexibility, autonomy, multiple income streams.',
        skills: ['Any', 'Discipline & Consistency', 'Communication Skills'],
        entryPath: 'Portfolio + Platform (Upwork, Fiverr)',
        prepTime: 'Short',
        salaryRange: '1,00,000 - 30,00,000',
        jobSecurity: 'Low',
        growthPotential: 'High',
        tags: ['flexible', 'remote', 'autonomous', 'creative'],
        streams: ['any'],
        priorities: ['work-life-balance', 'passion'],
        careerInterests: ['startup', 'creative'],
        workPreferences: ['creative-flexible'],
        educationLevel: ['any']
    },
    
    'content-creator': {
        title: 'Content Creator / Influencer',
        category: 'Alternative & Emerging Careers',
        categoryBadge: 'Hybrid',
        description: 'Create content for social media - flexible, multiple income sources.',
        skills: ['Creativity', 'Communication Skills', 'Leadership Qualities'],
        entryPath: 'Social Media Platform + Consistency',
        prepTime: 'Short',
        salaryRange: '50,000 - 50,00,000',
        jobSecurity: 'Low',
        growthPotential: 'High',
        tags: ['creative', 'social-media', 'flexible', 'influencer'],
        streams: ['any'],
        priorities: ['passion', 'creative'],
        careerInterests: ['creative'],
        workPreferences: ['creative-flexible'],
        educationLevel: ['any']
    },
    
    'graphic-designer': {
        title: 'Graphic Designer',
        category: 'Alternative & Emerging Careers',
        categoryBadge: 'Private',
        description: 'Create visual content for branding and marketing - artistic expression.',
        skills: ['Creativity', 'Communication Skills', 'Discipline & Consistency'],
        entryPath: 'Design Degree + Portfolio',
        prepTime: 'Short',
        salaryRange: '1,50,000 - 12,00,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        tags: ['creative', 'design', 'skill-based', 'remote'],
        streams: ['arts-humanities', 'any'],
        priorities: ['passion', 'creative'],
        careerInterests: ['private-sector', 'creative'],
        workPreferences: ['creative-flexible', 'desk-job'],
        educationLevel: ['higher-secondary', 'undergraduate', 'postgraduate']
    },

    'hr-manager': {
        title: 'HR Manager',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Manage human resources - recruiting, training, employee relations.',
        skills: ['Communication Skills', 'Leadership Qualities', 'Discipline & Consistency'],
        entryPath: 'BBA / Degree + Experience + Certifications',
        prepTime: 'Medium',
        salaryRange: '2,50,000 - 18,00,000',
        jobSecurity: 'High',
        growthPotential: 'High',
        tags: ['business', 'hr', 'people-management', 'corporate'],
        streams: ['commerce', 'arts-humanities'],
        priorities: ['salary', 'passion'],
        careerInterests: ['private-sector'],
        workPreferences: ['desk-job', 'helping-people'],
        educationLevel: ['undergraduate', 'postgraduate']
    },

    'marketing-manager': {
        title: 'Marketing Manager',
        category: 'Private & Skill-Based Careers',
        categoryBadge: 'Private',
        description: 'Plan and execute marketing strategies - creative + analytical.',
        skills: ['Communication Skills', 'Creativity', 'Analytical Skills'],
        entryPath: 'BBA / Any Degree + Experience',
        prepTime: 'Medium',
        salaryRange: '2,50,000 - 20,00,000',
        jobSecurity: 'Moderate',
        growthPotential: 'High',
        tags: ['business', 'marketing', 'creative', 'analytical'],
        streams: ['commerce', 'business', 'any'],
        priorities: ['salary', 'passion'],
        careerInterests: ['private-sector'],
        workPreferences: ['desk-job', 'creative-flexible'],
        educationLevel: ['undergraduate', 'postgraduate']
    },

    'school-teacher': {
        title: 'School Teacher',
        category: 'Higher Studies & Academic Paths',
        categoryBadge: 'Government',
        description: 'Shape young minds in schools - secure government/private jobs.',
        skills: ['Communication Skills', 'Leadership Qualities', 'Discipline & Consistency'],
        entryPath: 'B.Ed + State TET / CTET',
        prepTime: 'Medium',
        salaryRange: '20,000 - 80,000',
        jobSecurity: 'Very High',
        growthPotential: 'Moderate',
        tags: ['teaching', 'government', 'academics', 'security'],
        streams: ['any'],
        priorities: ['security', 'passion', 'social-service'],
        careerInterests: ['teaching', 'government'],
        workPreferences: ['helping-people'],
        educationLevel: ['undergraduate', 'postgraduate']
    }
};

// ============================================
// CAREER MATCHING ALGORITHM
// ============================================

function generateCareerSuggestions() {
    const answers = studentData.answers;
    
    // Extract answers
    const education = answers.question1;
    const stream = answers.question2;
    const careerInterest = answers.question3;
    const workPreference = answers.question4;
    const priority = answers.question5;
    const examPreparation = answers.question6;
    const selectedSkills = answers.question7 || [];

    const preferredDomains = getPreferredDomains({
        stream,
        careerInterest,
        workPreference,
        priority
    });
    
    // Score each career in database
    const careerScores = {};
    
    for (const [careerKey, career] of Object.entries(careerDatabase)) {
        let score = 0;
        let matchReasons = [];
        
        // 1. Education Level Match (20 points max)
        if (career.educationLevel.includes('any') || career.educationLevel.includes(education)) {
            score += 20;
            matchReasons.push('Your education level');
        }
        
        // 2. Stream/Domain Match (20 points max)
        if (career.streams.includes('any') || career.streams.includes(stream)) {
            score += 20;
            matchReasons.push('Your academic stream');
        } else if (stream && stream !== 'other') {
            score -= 10;
        }
        
        // 3. Career Interest Match (20 points max)
        if (career.careerInterests.includes(careerInterest)) {
            score += 20;
            matchReasons.push('Your career preference');
        }
        
        // 4. Work Preference Match (15 points max)
        if (career.workPreferences.includes(workPreference)) {
            score += 15;
            matchReasons.push('Your work style');
        }
        
        // 5. Priority Match (15 points max)
        if (career.priorities.includes(priority)) {
            score += 15;
            matchReasons.push('Your main priority');
        }

        // 6. Domain Focus Match (12 points max)
        const domainMatched = careerMatchesPreferredDomains(careerKey, career, preferredDomains);
        if (domainMatched) {
            score += 12;
            matchReasons.push(domainMatched);
        }

        // 7. Focused field boosts to keep results strongly aligned
        const focusedBoost = getFocusedCareerBoost(careerKey, {
            stream,
            careerInterest,
            workPreference,
            priority,
            examPreparation
        });
        if (focusedBoost.points > 0) {
            score += focusedBoost.points;
            if (focusedBoost.reason) {
                matchReasons.push(focusedBoost.reason);
            }
        }

        // 8. Exam Preparation Preference Match (8 points max)
        const examPreferenceReason = matchExamPreference(career, examPreparation);
        if (examPreferenceReason) {
            score += 8;
            matchReasons.push(examPreferenceReason);
        }

        // 9. Skills Match (10 points per matching skill, max 10)
        if (Array.isArray(selectedSkills)) {
            let skillsMatched = 0;
            selectedSkills.forEach(skill => {
                const skillName = formatSkillName(skill);
                if (career.skills.some(s => s.toLowerCase().includes(skillName.toLowerCase()))) {
                    skillsMatched++;
                }
            });
            
            if (skillsMatched > 0) {
                score += Math.min(10, skillsMatched * 5);
                matchReasons.push(`${skillsMatched} of your key skills`);
            }
        }
        
        careerScores[careerKey] = {
            score: Math.max(0, score),
            reasons: matchReasons
        };
    }
    
    // Sort careers by score (descending)
    const sortedCareerEntries = Object.entries(careerScores)
        .sort(([, a], [, b]) => b.score - a.score)
        .map(([key, value]) => ({ key, score: value.score }));
    
    // Get top 3-4 suggestions ensuring diversity
    const topCareers = selectDiverseCareers(sortedCareerEntries, 3);
    
    // Calculate match percentages
    const maxScore = 100;
    const suggestions = topCareers.map((careerKey, index) => ({
        careerKey,
        rank: index + 1,
        matchScore: Math.min(99, Math.floor((careerScores[careerKey].score / maxScore) * 100) + (5 - index * 2)),
        reasons: careerScores[careerKey].reasons,
        career: careerDatabase[careerKey]
    }));
    
    // Get alternative careers (different categories)
    const alternatives = getAlternativeCareers(topCareers, 2);
    
    return {
        suggestions,
        alternatives,
        careersAnalyzed: Object.keys(careerDatabase).length
    };
}

function getPreferredDomains({ stream, careerInterest, workPreference, priority }) {
    const domains = new Set();

    const streamToDomain = {
        'cs-it': 'computer',
        'engineering': 'computer',
        'medical': 'medical',
        'law': 'law',
        'arts-humanities': 'law',
        'science': 'medical',
        'commerce': 'business'
    };

    const interestToDomain = {
        'government': 'government',
        'private-sector': 'computer',
        'startup': 'business',
        'teaching': 'education',
        'creative': 'creative'
    };

    const workToDomain = {
        'desk-job': 'computer',
        'helping-people': 'medical',
        'research-analysis': 'law',
        'field-work': 'government',
        'creative-flexible': 'creative'
    };

    const priorityToDomain = {
        'security': 'government',
        'social-service': 'medical',
        'salary': 'computer',
        'passion': 'creative'
    };

    if (streamToDomain[stream]) domains.add(streamToDomain[stream]);
    if (interestToDomain[careerInterest]) domains.add(interestToDomain[careerInterest]);
    if (workToDomain[workPreference]) domains.add(workToDomain[workPreference]);
    if (priorityToDomain[priority]) domains.add(priorityToDomain[priority]);

    return domains;
}

function careerMatchesPreferredDomains(careerKey, career, preferredDomains) {
    if (!preferredDomains || preferredDomains.size === 0) return '';

    const profile = [
        careerKey,
        career.title,
        career.category,
        career.description,
        ...(career.tags || [])
    ].join(' ').toLowerCase();

    const domainRules = {
        government: { keywords: ['government', 'upsc', 'ssc', 'tnpsc', 'rrb', 'defence', 'exam-based'], reason: 'Your government-career preference' },
        computer: { keywords: ['software', 'web', 'data', 'ai', 'cyber', 'cloud', 'technology', 'it'], reason: 'Your computer-based career interest' },
        medical: { keywords: ['medical', 'nurse', 'health', 'lab', 'public health'], reason: 'Your medical/service orientation' },
        law: { keywords: ['law', 'legal', 'judge', 'judicial', 'advocate', 'court'], reason: 'Your law/legal aptitude' },
        business: { keywords: ['business', 'management', 'marketing', 'finance', 'entrepreneur'], reason: 'Your business-management inclination' },
        education: { keywords: ['teacher', 'lecturer', 'research', 'educator', 'academic'], reason: 'Your teaching/research interest' },
        creative: { keywords: ['creative', 'design', 'content', 'animator', 'influencer'], reason: 'Your creative work preference' }
    };

    for (const domain of preferredDomains) {
        const rule = domainRules[domain];
        if (!rule) continue;
        if (rule.keywords.some(keyword => profile.includes(keyword))) {
            return rule.reason;
        }
    }

    return '';
}

function matchExamPreference(career, examPreparation) {
    const isExamHeavy = (career.tags || []).includes('exam-based') || career.categoryBadge === 'Government';
    const isSkillHeavy = (career.tags || []).includes('skill-based') || career.categoryBadge === 'Private';
    const prep = (career.prepTime || '').toLowerCase();

    if (examPreparation === 'long-term' && isExamHeavy) {
        return 'Your readiness for competitive exam preparation';
    }

    if (examPreparation === 'skill-based' && isSkillHeavy) {
        return 'Your preference for skill-based path';
    }

    if (examPreparation === 'short-term' && (prep === 'short' || prep === 'medium')) {
        return 'Your short-term preparation preference';
    }

    if (examPreparation === 'not-sure') {
        return 'Balanced option for your current flexibility';
    }

    return '';
}

function getFocusedCareerBoost(careerKey, profile) {
    const { stream, careerInterest, workPreference, priority, examPreparation } = profile;
    let points = 0;
    let reason = '';

    const streamBoosts = {
        'cs-it': {
            'software-developer': 18,
            'web-developer': 16,
            'data-scientist': 14,
            'ai-ml-engineer': 16,
            'cybersecurity': 14,
            'cloud-engineer': 14
        },
        'medical': {
            'nurse': 20,
            'lab-technician': 18,
            'medical-coder': 17,
            'public-health-worker': 18
        },
        'law': {
            'lawyer-advocate': 22,
            'judicial-services': 20
        },
        'engineering': {
            'software-developer': 16,
            'ai-ml-engineer': 14,
            'cloud-engineer': 13,
            'defence': 12
        },
        'commerce': {
            'business-analyst': 15,
            'banking': 14,
            'marketing-manager': 13,
            'hr-manager': 12
        },
        'arts-humanities': {
            'lawyer-advocate': 15,
            'school-teacher': 14,
            'content-creator': 12,
            'graphic-designer': 11
        },
        'science': {
            'data-scientist': 14,
            'academic-researcher': 14,
            'public-health-worker': 13
        }
    };

    const interestBoosts = {
        'government': {
            'upsc': 18,
            'tnpsc': 16,
            'ssc': 16,
            'banking': 14,
            'railway': 14,
            'defence': 15,
            'judicial-services': 14
        },
        'private-sector': {
            'software-developer': 14,
            'data-scientist': 13,
            'business-analyst': 12,
            'marketing-manager': 11,
            'lawyer-advocate': 10
        },
        'startup': {
            'entrepreneur': 18,
            'web-developer': 12,
            'digital-marketer': 10
        },
        'teaching': {
            'school-teacher': 18,
            'college-lecturer': 15,
            'academic-researcher': 14,
            'online-educator': 13
        },
        'creative': {
            'ui-ux-designer': 16,
            'graphic-designer': 16,
            'content-creator': 15,
            'digital-marketer': 12
        }
    };

    const workBoosts = {
        'desk-job': {
            'software-developer': 10,
            'data-scientist': 10,
            'business-analyst': 9,
            'medical-coder': 8,
            'lawyer-advocate': 8
        },
        'helping-people': {
            'nurse': 11,
            'public-health-worker': 11,
            'school-teacher': 10,
            'judicial-services': 9
        },
        'research-analysis': {
            'data-scientist': 10,
            'academic-researcher': 10,
            'lawyer-advocate': 9,
            'judicial-services': 9
        },
        'field-work': {
            'defence': 11,
            'railway': 8,
            'public-health-worker': 8
        },
        'creative-flexible': {
            'ui-ux-designer': 10,
            'content-creator': 10,
            'graphic-designer': 9,
            'freelancer': 9
        }
    };

    const priorityBoosts = {
        'security': {
            'upsc': 10,
            'tnpsc': 9,
            'ssc': 9,
            'banking': 8,
            'judicial-services': 8
        },
        'salary': {
            'ai-ml-engineer': 9,
            'data-scientist': 8,
            'software-developer': 8,
            'lawyer-advocate': 7
        },
        'social-service': {
            'public-health-worker': 9,
            'school-teacher': 8,
            'judicial-services': 8
        }
    };

    points += (streamBoosts[stream] && streamBoosts[stream][careerKey]) || 0;
    points += (interestBoosts[careerInterest] && interestBoosts[careerInterest][careerKey]) || 0;
    points += (workBoosts[workPreference] && workBoosts[workPreference][careerKey]) || 0;
    points += (priorityBoosts[priority] && priorityBoosts[priority][careerKey]) || 0;

    if (examPreparation === 'long-term' && (careerKey === 'upsc' || careerKey === 'judicial-services' || careerKey === 'defence')) {
        points += 6;
    }
    if (examPreparation === 'skill-based' && (careerKey === 'software-developer' || careerKey === 'web-developer' || careerKey === 'ui-ux-designer')) {
        points += 6;
    }

    if (points > 0) {
        reason = 'Strong match for your selected field focus';
    }

    return { points, reason };
}

// Select diverse careers from different categories
function selectDiverseCareers(sortedCareerEntries, count) {
    const selected = [];
    const categoriesUsed = new Set();
    const highConfidence = sortedCareerEntries.filter((entry, index) => {
        if (index === 0) return true;
        return entry.score >= Math.max(20, sortedCareerEntries[0].score - 18);
    });

    for (const { key: careerKey } of highConfidence) {
        const career = careerDatabase[careerKey];
        
        // Always take top career
        if (selected.length === 0) {
            selected.push(careerKey);
            categoriesUsed.add(career.category);
        }
        // For next careers, prefer different categories
        else if (!categoriesUsed.has(career.category) && selected.length < count) {
            selected.push(careerKey);
            categoriesUsed.add(career.category);
        }
        
        if (selected.length === count) break;
    }
    
    // Fill remaining if needed (falls back to highest scores)
    while (selected.length < count) {
        for (const { key: careerKey } of sortedCareerEntries) {
            if (!selected.includes(careerKey)) {
                selected.push(careerKey);
                break;
            }
        }
    }
    
    return selected;
}

// Get alternative careers from different categories
function getAlternativeCareers(topCareers, count) {
    const topCategories = topCareers.map(key => careerDatabase[key].category);
    const alternatives = [];
    
    for (const [careerKey, career] of Object.entries(careerDatabase)) {
        if (!topCareers.includes(careerKey) && !topCategories.includes(career.category)) {
            alternatives.push(careerKey);
        }
        if (alternatives.length === count) break;
    }
    
    return alternatives;
}

// Format skill names for matching
function formatSkillName(skill) {
    const skillMap = {
        'logical-thinking': 'Logical Thinking',
        'communication': 'Communication Skills',
        'leadership': 'Leadership Qualities',
        'creativity': 'Creativity',
        'analytical': 'Analytical Skills',
        'discipline': 'Discipline & Consistency'
    };
    return skillMap[skill] || skill;
}

// ============================================
// RENDER CAREER CARDS
// ============================================

function renderCareerCards() {
    const { suggestions, alternatives, careersAnalyzed } = generateCareerSuggestions();
    
    // Store for later use
    studentData.selectedCareers = suggestions.map(s => s.careerKey);
    
    // Update summary bar
    document.getElementById('careersAnalyzed').textContent = careersAnalyzed;
    document.getElementById('topMatchScore').textContent = suggestions[0].matchScore + '%';
    
    // Render ranked career cards
    const container = document.getElementById('rankedCareersContainer');
    container.innerHTML = '';
    
    suggestions.forEach((suggestion) => {
        const card = createRankedCareerCard(suggestion);
        container.appendChild(card);
    });
    
    // Render alternative careers if available
    if (alternatives.length > 0) {
        const altContainer = document.getElementById('alternativeCareersContainer');
        altContainer.innerHTML = '';
        const section = document.getElementById('alternativeCareersSection');
        section.classList.remove('hidden');
        
        alternatives.forEach(careerKey => {
            const career = careerDatabase[careerKey];
            const card = createAlternativeCareerCard(career, careerKey);
            altContainer.appendChild(card);
        });
    }
}

function createRankedCareerCard(suggestion) {
    const { rank, matchScore, reasons, career, careerKey } = suggestion;
    const rankIcon = ['🥇', '🥈', '🥉'][rank - 1] || '⭐';
    
    const card = document.createElement('div');
    card.className = 'ranked-career-card';
    card.innerHTML = `
        <div class="card-rank-badge">
            <span class="rank-icon">${rankIcon}</span>
            <span class="rank-label">${rank === 1 ? 'Best Fit' : rank === 2 ? 'Good Fit' : 'Explore Later'}</span>
        </div>
        
        <div class="card-header">
            <h3 class="career-title">${career.title}</h3>
            <span class="career-type-badge ${career.categoryBadge.toLowerCase()}">${career.categoryBadge}</span>
        </div>
        
        <div class="match-percentage">
            <div class="match-circle">
                <span class="match-value">${matchScore}%</span>
                <span class="match-label">Match</span>
            </div>
            <div class="match-bar">
                <div class="match-fill" style="width: ${matchScore}%"></div>
            </div>
        </div>
        
        <div class="card-description">
            <p>${career.description}</p>
        </div>
        
        <div class="reasons-section">
            <p class="reasons-label">Why this career matches you:</p>
            <ul class="reasons-list">
                ${reasons.map(reason => `<li>✓ ${reason}</li>`).join('')}
            </ul>
        </div>
        
        <div class="card-details">
            <div class="detail-group">
                <div class="detail">
                    <span class="detail-icon">💼</span>
                    <div>
                        <span class="detail-label">Key Skills</span>
                        <p class="detail-value">${career.skills.slice(0, 2).join(', ')}</p>
                    </div>
                </div>
                <div class="detail">
                    <span class="detail-icon">🎓</span>
                    <div>
                        <span class="detail-label">Entry Path</span>
                        <p class="detail-value">${career.entryPath}</p>
                    </div>
                </div>
            </div>
            
            <div class="detail-group">
                <div class="detail">
                    <span class="detail-icon">⏱️</span>
                    <div>
                        <span class="detail-label">Preparation</span>
                        <p class="detail-value">${career.prepTime} Term</p>
                    </div>
                </div>
                <div class="detail">
                    <span class="detail-icon">💰</span>
                    <div>
                        <span class="detail-label">Salary Range</span>
                        <p class="detail-value">₹${career.salaryRange}</p>
                    </div>
                </div>
            </div>
        </div>
        
        <button class="btn btn-primary btn-choose" onclick="selectCareer('${careerKey}')">
            ✓ Choose This Path
        </button>
    `;
    
    return card;
}

function createAlternativeCareerCard(career, careerKey) {
    const card = document.createElement('div');
    card.className = 'alternative-career-card';
    card.innerHTML = `
        <div class="alt-card-header">
            <h4>${career.title}</h4>
            <span class="category-tag">${career.category}</span>
        </div>
        <p class="alt-card-desc">${career.description}</p>
        <div class="alt-card-footer">
            <span class="skills-preview">${career.skills.slice(0, 2).join(' • ')}</span>
            <button class="btn btn-outline btn-sm" onclick="selectCareer('${careerKey}')">
                Explore →
            </button>
        </div>
    `;
    return card;
}

// ============================================
// CAREER SELECTION
// ============================================

function selectCareer(careerKey) {
    const career = careerDatabase[careerKey];
    
    // Store selected career
    localStorage.setItem('selectedCareer', careerKey);
    sessionStorage.setItem('selectedCareer', careerKey);
    
    // Show loading
    document.getElementById('loadingOverlay').classList.remove('hidden');
    
    // Redirect after brief delay
    setTimeout(() => {
        window.location.href = 'career-dashboard.html';
    }, 1000);
}

// ============================================
// INITIALIZATION
// ============================================

window.addEventListener('DOMContentLoaded', function() {
    // Check user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'index.html';
        return;
    }
    
    // Retrieve and validate student data
    if (!retrieveStudentData()) {
        return;
    }
    
    // Update UI with student name
    document.getElementById('studentName').textContent = studentData.name;
    
    // Generate and render career suggestions
    renderCareerCards();
});

// Retake questionnaire button
document.addEventListener('DOMContentLoaded', function() {
    const retakeBtn = document.getElementById('retakeQuestionnaire');
    if (retakeBtn) {
        retakeBtn.addEventListener('click', () => {
            // Clear stored data
            localStorage.removeItem('questionsAnswered');
            sessionStorage.removeItem('questionsAnswered');
            localStorage.removeItem('selectedCareers');
            sessionStorage.removeItem('selectedCareers');
            
            // Redirect to questionnaire
            window.location.href = 'career-guidance.html';
        });
    }
});

// Modal close button
document.addEventListener('DOMContentLoaded', function() {
    const modalClose = document.getElementById('modalClose');
    const modal = document.getElementById('careerModal');
    
    if (modalClose && modal) {
        modalClose.addEventListener('click', () => {
            modal.classList.add('hidden');
        });
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    }
});
