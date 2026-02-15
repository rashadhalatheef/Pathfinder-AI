export const personalityQuestions = [
  {
    trait: 'openness',
    question: 'I enjoy exploring new technologies and unconventional approaches to solve problems.',
  },
  {
    trait: 'conscientiousness',
    question: 'When working on a project, I pay close attention to details and strive for high-quality, bug-free code.',
  },
  {
    trait: 'extraversion',
    question: 'I thrive in collaborative environments and enjoy discussing ideas in team meetings or pair programming sessions.',
  },
  {
    trait: 'agreeableness',
    question: 'I find it rewarding to help teammates, share knowledge, and provide constructive feedback on their code.',
  },
  {
    trait: 'neuroticism',
    question: 'I feel stressed or frustrated when a critical system fails or when I\'m under pressure to meet a tight deadline.',
  },
  {
    trait: 'openness',
    question: 'I am curious about how systems work and often find myself deconstructing them to understand them better.',
  },
  {
    trait: 'conscientiousness',
    question: 'I prefer having a well-defined plan and clear requirements before starting a coding task.',
  },
];

export const skillQuestions = [
  {
    skill: 'programmingLogic',
    question: 'What is the output of `console.log(1 + "2" + 3)`?',
    options: ['"123"', '"6"', '"15"', 'Error'],
    answer: '"123"',
    difficulty: 'beginner',
  },
  {
    skill: 'problemSolving',
    question:
      'You have an array of numbers. How would you find the largest number?',
    options: [
      'Sort the array and take the first element',
      'Iterate through the array, keeping track of the max value',
      'Use a hash map',
      'The last element is always the largest',
    ],
    answer: 'Iterate through the array, keeping track of the max value',
    difficulty: 'beginner',
  },
  {
    skill: 'math',
    question: 'What is 25% of 200?',
    options: ['25', '50', '75', '100'],
    answer: '50',
    difficulty: 'beginner',
  },
  {
    skill: 'analyticalThinking',
    question: 'A user reports a bug that you cannot reproduce. What is your first step?',
    options: [
      'Ask the user for more details (screenshots, steps to reproduce)',
      'Close the bug report as "cannot reproduce"',
      'Try to guess what the user did',
      'Start rewriting the related code from scratch',
    ],
    answer: 'Ask the user for more details (screenshots, steps to reproduce)',
    difficulty: 'beginner',
  },
  {
    skill: 'analyticalThinking',
    question:
      'If all A are B, and some B are C, which statement must be true?',
    options: [
      'All A are C',
      'Some A are C',
      'No A are C',
      'None of the above',
    ],
    answer: 'None of the above',
    difficulty: 'intermediate',
  },
  {
    skill: 'programmingLogic',
    question: 'What is a "race condition" in concurrent programming?',
    options: [
      'When two programs compete to finish first',
      'An error caused by the timing of multiple, unsynchronized threads accessing shared data',
      'A feature where code runs faster when executed multiple times',
      'A type of network latency issue',
    ],
    answer: 'An error caused by the timing of multiple, unsynchronized threads accessing shared data',
    difficulty: 'intermediate',
  },
  {
    skill: 'problemSolving',
    question: 'What data structure is most efficient for implementing a "Last-In, First-Out" (LIFO) behavior?',
    options: ['Queue', 'Stack', 'Linked List', 'Binary Tree'],
    answer: 'Stack',
    difficulty: 'intermediate',
  },
    {
    skill: 'programmingLogic',
    question: 'In object-oriented programming, what is the main purpose of an interface?',
    options: [
      'To store data for a class',
      'To define a contract of methods that a class must implement',
      'To create instances of objects',
      'To hide the implementation details of a class',
    ],
    answer: 'To define a contract of methods that a class must implement',
    difficulty: 'advanced',
  },
    {
    skill: 'problemSolving',
    question: "You need to sort a very large dataset that doesn't fit into memory. Which sorting algorithm approach would be most suitable?",
    options: ['Quick Sort', 'Bubble Sort', 'External Sort (e.g., merge sort on chunks)', 'Insertion Sort'],
    answer: 'External Sort (e.g., merge sort on chunks)',
    difficulty: 'advanced',
  }
];

export const workStylePreferences = [
  { id: 'collaborative', label: 'Collaborative team environment' },
  { id: 'independent', label: 'Independent with high autonomy' },
  { id: 'structured', label: 'Structured and predictable tasks' },
  { id: 'flexible', label: 'Flexible and dynamic environment' },
  { id: 'fast-paced', label: 'Fast-paced and deadline-driven' },
  { id: 'remote', label: 'Remote work' },
];

export const interestQuestions = [
  {
    id: 'interest_development',
    label: 'Building websites and web applications',
  },
  {
    id: 'interest_data',
    label: 'Analyzing data to find patterns and insights',
  },
  {
    id: 'interest_security',
    label: 'Protecting computer systems from cyber attacks',
  },
  {
    id: 'interest_uidesign',
    label: 'Designing user-friendly and visually appealing interfaces',
  },
  {
    id: 'interest_cloud',
    label: 'Working with cloud infrastructure and services (like AWS, Azure)',
  },
  {
    id: 'interest_mobile',
    label: 'Creating applications for mobile devices (iOS, Android)',
  },
    {
    id: 'interest_testing',
    label: 'Finding and fixing bugs in software (Quality Assurance)',
  },
];

export const careerData: Record<
  string,
  {
    title: string;
    description: string;
    bannerImageId: string;
    roadmap: { title: string; description: string }[];
    salary: {
      local: { average: number; range: [number, number] };
      global: { average: number; range: [number, number] };
    };
    jobDemand: {
      local: { trend: number; topCompanies: string[] };
      global: { trend: number; topCompanies: string[] };
    };
    resources: {
      title: string;
      type: 'Course' | 'YouTube' | 'Certification';
      url: string;
    }[];
  }
> = {
  'web-developer': {
    title: 'Web Developer',
    description:
      'Web developers create and maintain websites. They are responsible for the site\'s technical aspects, such as its performance and capacity, which are measures of a website\'s speed and how much traffic the site can handle. They also may create content for the site.',
    bannerImageId: 'web-developer-banner',
    roadmap: [
      {
        title: 'Step 1: Master the Basics (HTML, CSS, JavaScript)',
        description:
          'Learn the fundamental building blocks of the web. HTML for structure, CSS for styling, and JavaScript for interactivity.',
      },
      {
        title: 'Step 2: Learn a Frontend Framework',
        description:
          'Choose a modern framework like React, Vue, or Angular to build complex user interfaces efficiently.',
      },
      {
        title: 'Step 3: Understand Backend Development',
        description:
          'Learn a backend language (like Node.js, Python, or Go) and how to work with databases and APIs.',
      },
      {
        title: 'Step 4: Build a Portfolio',
        description:
          'Create several projects to showcase your skills to potential employers. This is a crucial step.',
      },
    ],
    salary: {
      local: { average: 120000, range: [80000, 200000] },
      global: { average: 75000, range: [55000, 110000] },
    },
    jobDemand: {
      local: {
        trend: 15,
        topCompanies: ['WSO2', 'Sysco Labs', '99x'],
      },
      global: {
        trend: 13,
        topCompanies: ['Google', 'Meta', 'Amazon'],
      },
    },
    resources: [
      {
        title: 'The Odin Project',
        type: 'Course',
        url: 'https://www.theodinproject.com/',
      },
      {
        title: 'freeCodeCamp',
        type: 'YouTube',
        url: 'https://www.youtube.com/channel/UC8butISFwT-Wl7EV0hUK0BQ',
      },
      {
        title: 'AWS Certified Developer - Associate',
        type: 'Certification',
        url: 'https://aws.amazon.com/certification/certified-developer-associate/',
      },
    ],
  },
  'data-scientist': {
    title: 'Data Scientist',
    description:
      'Data scientists use their analytical, statistical, and programming skills to collect, analyze, and interpret large data sets. They then use this information to develop data-driven solutions to difficult business challenges.',
    bannerImageId: 'data-scientist-banner',
    roadmap: [
      {
        title: 'Step 1: Foundational Math and Statistics',
        description:
          'Strengthen your understanding of linear algebra, calculus, and statistical principles.',
      },
      {
        title: 'Step 2: Learn Python and its Data Science Libraries',
        description:
          'Master Python along with libraries like Pandas, NumPy, Scikit-learn, and Matplotlib.',
      },
      {
        title: 'Step 3: Study Machine Learning Concepts',
        description:
          'Dive deep into machine learning algorithms, understanding both the theory and practical application.',
      },
      {
        title: 'Step 4: Practice with Real-World Datasets',
        description:
          'Work on projects using datasets from platforms like Kaggle to build practical experience.',
      },
    ],
    salary: {
      local: { average: 180000, range: [120000, 300000] },
      global: { average: 120000, range: [95000, 160000] },
    },
    jobDemand: {
      local: {
        trend: 25,
        topCompanies: ['Dialog Axiata', 'HCLTech', 'Acumatica'],
      },
      global: {
        trend: 22,
        topCompanies: ['Microsoft', 'Apple', 'NVIDIA'],
      },
    },
    resources: [
      {
        title: 'Data Science Specialization by Johns Hopkins (Coursera)',
        type: 'Course',
        url: 'https://www.coursera.org/specializations/jhu-data-science',
      },
      {
        title: 'StatQuest with Josh Starmer',
        type: 'YouTube',
        url: 'https://www.youtube.com/c/StatQuestwithJoshStarmer',
      },
      {
        title: 'TensorFlow Developer Certificate',
        type: 'Certification',
        url: 'https://www.tensorflow.org/certificate',
      },
    ],
  },
  'cybersecurity-analyst': {
    title: 'Cybersecurity Analyst',
    description:
      'Cybersecurity analysts plan and carry out security measures to protect an organization\'s computer networks and systems. Their responsibilities are continually expanding as the number of cyberattacks increases.',
    bannerImageId: 'cybersecurity-analyst-banner',
    roadmap: [
      {
        title: 'Step 1: Networking Fundamentals',
        description:
          'Understand TCP/IP, OSI model, and how networks function. This is non-negotiable.',
      },
      {
        title: 'Step 2: Learn about Security Principles',
        description:
          'Study cryptography, access control, and the CIA triad (Confidentiality, Integrity, Availability).',
      },
      {
        title: 'Step 3: Get Hands-On with Security Tools',
        description:
          'Learn to use tools like Wireshark, Metasploit, and Nmap. Practice in a safe lab environment.',
      },
      {
        title: 'Step 4: Earn a Foundational Certification',
        description:
          'Consider certifications like CompTIA Security+ or Certified Ethical Hacker (CEH) to validate your skills.',
      },
    ],
    salary: {
      local: { average: 150000, range: [100000, 250000] },
      global: { average: 90000, range: [70000, 120000] },
    },
    jobDemand: {
      local: {
        trend: 30,
        topCompanies: ['Sri Lanka CERT', 'Dialog Axiata', 'Commercial Bank'],
      },
      global: {
        trend: 33,
        topCompanies: ['Palo Alto Networks', 'CrowdStrike', 'Mandiant'],
      },
    },
    resources: [
      {
        title: 'TryHackMe',
        type: 'Course',
        url: 'https://tryhackme.com/',
      },
      {
        title: 'Professor Messer',
        type: 'YouTube',
        url: 'https://www.professormesser.com/',
      },
      {
        title: 'CompTIA Security+',
        type: 'Certification',
        url: 'https://www.comptia.org/certifications/security',
      },
    ],
  },
  'software-engineer': {
    title: 'Software Engineer',
    description: 'Software engineers apply engineering principles to the design, development, maintenance, testing, and evaluation of computer software. They work on a wide variety of projects, from operating systems to mobile applications.',
    bannerImageId: 'software-engineer-banner',
    roadmap: [
        {
            title: 'Step 1: Choose a Programming Language',
            description: 'Start with a versatile language like Python, Java, or C++. Master its syntax and core concepts.',
        },
        {
            title: 'Step 2: Learn Data Structures and Algorithms',
            description: 'This is the core of software engineering. Understand arrays, linked lists, trees, graphs, sorting, and searching algorithms.',
        },
        {
            title: 'Step 3: Understand Software Development Lifecycle (SDLC)',
            description: 'Learn about different methodologies like Agile and Waterfall, and practices like version control with Git.',
        },
        {
            title: 'Step 4: Specialize and Build',
            description: 'Choose a specialization (e.g., backend, mobile, embedded systems) and build complex projects to demonstrate your abilities.',
        },
    ],
    salary: {
        local: { average: 160000, range: [100000, 280000] },
        global: { average: 110000, range: [85000, 150000] },
    },
    jobDemand: {
        local: {
            trend: 20,
            topCompanies: ['WSO2', 'IFS', 'Virtusa'],
        },
        global: {
            trend: 21,
            topCompanies: ['Google', 'Microsoft', 'Oracle'],
        },
    },
    resources: [
        {
            title: 'CS50: Introduction to Computer Science (Harvard)',
            type: 'Course',
            url: 'https://pll.harvard.edu/course/cs50-introduction-computer-science',
        },
        {
            title: 'NeetCode',
            type: 'YouTube',
            url: 'https://www.youtube.com/@NeetCode',
        },
        {
            title: 'Oracle Certified Professional, Java SE Programmer',
            type: 'Certification',
            url: 'https://education.oracle.com/java-se-17-developer/pexam_1Z0-829',
        },
    ],
  },
};

export const dashboardData = {
  lastAssessment: {
    date: '2024-07-20',
    scores: [
      { name: 'Logic', value: 85 },
      { name: 'Problem Solving', value: 90 },
      { name: 'Math', value: 75 },
      { name: 'Analytical', value: 88 },
    ],
  },
  topCareerMatches: [
    { name: 'Data Scientist', match: 92, slug: 'data-scientist' },
    { name: 'Software Engineer', match: 88, slug: 'software-engineer' },
    { name: 'Web Developer', match: 82, slug: 'web-developer' },
  ],
  progress: [
    { date: 'Jan', 'Problem Solving': 60, 'Programming Logic': 70 },
    { date: 'Mar', 'Problem Solving': 75, 'Programming Logic': 72 },
    { date: 'May', 'Problem Solving': 78, 'Programming Logic': 80 },
    { date: 'Jul', 'Problem Solving': 90, 'Programming Logic': 85 },
  ],
};
