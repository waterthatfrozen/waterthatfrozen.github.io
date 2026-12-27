const education = [
  {
    degree: `Master of Science in Electrical and Computer Engineering`,
    school: `<a href="https://www.cmu.edu/ece/">Carnegie Mellon University</a>`,
    year: `January 2026 - Present`,
    gpa: `4.00/4.00`,
    detail: `MS in Electrical and Computer Engineering, Advanced Study Program<br/>Royal Thai Government Scholarship Recipient (Under Ministry of Higher Education, Science, Research and Innovation)`,
    link: null,
    courses: [
      "18-844 (F26) - Embedded Machine Learning",
      "18-749 (F26) - Building Reliable Distributed Systems",
      "14-642 (F26) - Introduction to Embedded Systems",
      "18-613 (S26) - Foundations of Computer Systems",
      "17-722 (S26) - Human-AI Interaction using Sensing Systems",
      "49-736 (S26) - AI and IoT for the Real World",
    ],
  },
  {
    degree: `Bachelor of Engineering (Digital Engineering), First-class Honors`,
    school: `<a href="https://www.siit.tu.ac.th/">Sirindhorn International Institute of Technology (SIIT), Thammasat University.</a>`,
    year: `August 2019 - May 2023`,
    gpa: `3.93/4.00`,
    detail: `- Major in Application Software Development. <br/>
        - Four-year continuous full scholarship recipient <br/>
        - Outstanding Activitiy Performance scholarship recipient <br/>
        - Vice president of Digital Engineering Student Committee, Class year 2019 (DE1 SIIT28)<br/>
        - Achieved first rank of class year in the curriculum during academic year 2020, 2021, 2022.<br/>
        - Received Bhumibol Scholarship Medal for Outstanding Academic Performance Under the Royal Patronage of King Bhumibol Adulyadej, Graduate Class of Academic Year 2022.`,
    link: null,
    courses: [
      "DES423 (22S1) - Applied Machine Learning and AI",
      "DES424 (22S1) - Cloud-based Application Development",
      "DES427 (22S1) - Mobile Application Development",
      "DES433 (22S1) - Data Visualization",
      "DES421 (21S2) - Location-based Services and Digital Mapping",
      "DES422 (21S2) - Business Application Development",
      "DES429 (21S2) - Accounting Information Systems",
      "DES332 (21S2) - Computer and Network Security",
      "DES329 (21S2) - System Analysis and Design",
      "DES331 (21S1) - Computer Network Architecture and Protocols",
      "CSS322 (21S1) - Scientific Computing",
      "CSS324 (21S1) - Artificial Intelligence",
      "CSS325 (21S1) - Database Systems",
      "DES232 (20S2) - Introduction to Data Communications",
      "DES227 (20S2) - Algorithms Design",
      "DES229 (20S2) - Human-Computer Interface Design",
      "CSS225 (20S2) - Operating Systems",
      "CSS221 (20S2) - Computer Graphics and Applications",
      "DES221 (20S1) - Data Structure and Algorithms",
      "CSS224 (20S1) - Computer Architecture",
      "EES371 (20S1) - Digital Circuit",
      "DES201 (20S1) - Discrete Mathematics",
      "GTS231 (20S1) - Law and Technology",
      "DES102 (19S2) - Object-Oriented Programming",
    ],
  },
  {
    degree: `High School`,
    school: `Princess Chulaborn Science High School Trang`,
    year: `May 2016 - February 2019`,
    gpa: `3.71/4.00`,
    detail: `Science and Mathematics Program`,
    link: null,
    courses: [],
  },
];

const work = [
  {
    position: "Private Tutor",
    company: "Self-employed / Freelance",
    year: "June 2026 - November 2026",
    detail: `- Tutoring upcoming freshman students in Introduction to Programming with Python <br/>
             - Providing hands-on programming exercises and exams to improve problem-solving skills`,
    link: null,
  },
  {
    position: "Software Engineer",
    company: "Agoda Services Co., Ltd.",
    year: "February 2025 - December 2025",
    detail: `- Modernized the AP Payout system to increase scalability and processing capacity for processing financial transactions of more than eighteen billion dollars per year.<br/>
                 - Transformed payout channel migration flow to handle supplier's request to change their preferred channel, reduced operational wait time and increased data integrity.<br/>
                 - Mentored software engineer interns and contractors on assigned projects, ensuring timely and quality delivery.`,
    link: null,
  },
  {
    position: `Associate Software Engineer`,
    company: `Agoda Services Co., Ltd.`,
    year: `May 2023 - January 2025`,
    detail: `- Implemented a simplified virtual credit card usage flow for Japanese accommodation suppliers, increasing virtual card adoption rate by suppliers in Japan and rebates income.<br/>
                 - Onboarded variable payout date feature to facilitate supplier's demand, enhancing system's flexibility.<br/>
                 - Integrated virtual credit card for payout usage to third-party vendors and activities suppliers with a reconciliation process.`,
    link: null,
  },
  {
    position: `Software Engineer Intern`,
    company: `Agoda Services Co., Ltd.`,
    year: `January 2023 - April 2023`,
    detail: `- Implemented database credentials rotation of legacy services with Vault, improving the company's financial processing system and data.<br/>
                 - Onboarded critical services in domain to the company's new private cloud architecture with Docker and Kubernetes clusters, improving system's reliability and redundancy.`,
    link: null,
  },
];

const research = [
  {
    position: "Research Assistant",
    company:
      "Sirindhorn International Institute of Technology (SIIT), Thammasat University",
    year: "May 2026 - Present",
    detail: `- Developing a system to support a federated learning model for osteoporosis diagnosis across multiple hospital nodes.<br/>
             - Implementing a privacy-preserving model training approach while ensuring training data never leaves the local hospital environment.<br/>
             - Designed system architecture and data flow for both centralized and decentralized training models, ensuring scalability and efficiency in model training across distributed nodes.`,
    link: null,
  },
  {
    position: `Undergraduate Research Assistant`,
    company: `Thammasat University Smart Street Light Unit, AI Ready City Networking in RUN Project`,
    year: `June 2022 - December 2022`,
    detail: `- Developed a web application to monitor and control the lighting system on campus, providing safety to residents and easier maintenance to university staff.<br/>
                 - Integrated a data collection and analytics system to predict more efficient usage, reducing electricity cost and maintenance time.<br/>
                 - Published the research in 2 international journals and 1 international conference.`,
    link: null,
  },
  {
    position: `Undergraduate Research Assistant`,
    company: `Biomedical Image Processing Unit, SIIT, Thammasat University`,
    year: `June 2021 - July 2021`,
    detail: `Worked on Hemorrhage Segmentation using a thresholding method with Multi-Region Contrast Enhancement in Mobile Fundus Images`,
    link: null,
  },
];

const publication = [
  {
    title: `Data-centric Smart Street Light Monitoring and Visualization Platform for Campus Management`,
    type: `International Journal Article`,
    journal: `Journal of Information and Communication Convergence Engineering 2023; 21(3): 216-224`,
    publisher: `Korea Institute of Information and Communication Engineering`,
    publishedDate: `September 2023`,
    doi: `10.56977/jicce.2023.21.3.216`,
    link: `https://www.jicce.org/journal/view.html?uid=1231`,
  },
  {
    title: `Automated Street Light Adjustment System on Campus with AI-Assisted Data Analytics`,
    type: `International Journal Article`,
    journal: `Sensors 2023, 23(4), 1853`,
    publisher: `Multidisciplinary Digital Publishing Institute (MDPI)`,
    publishedDate: `February 2023`,
    doi: `10.3390/s23041853`,
    link: `https://www.mdpi.com/1424-8220/23/4/1853`,
  },
  {
    title: `Smart Street Light Monitoring and Visualization Platform for Campus Management`,
    type: `International Conference Paper`,
    journal: `2022 International Joint Symposium on Artificial Intelligence and Natural Language Processing`,
    publisher: `IEEE Xplore`,
    publishedDate: `November 2022`,
    doi: `10.1109/iSAI-NLP56921.2022.9960257`,
    link: `https://ieeexplore.ieee.org/document/9960257`,
  },
];

const award = [
  {
    year: "2024",
    titles: [
      "Royal Thai Government Scholarship Recipient (Under Ministry of Higher Education, Science, Research and Innovation) for Masters and PhD Level",
    ],
  },
  {
    year: "2023",
    titles: [
      "Bhumibol Scholarship Medal for Outstanding Academic Performance Under the Royal Patronage of King Bhumibol Adulyadej, Graduate Class of Academic Year 2022",
      "Top student in the graduating class (Gold Medal), Digital Engineering Curriculum, Academic Excellence Awards of Academic Year 2022",
      "Highest rank of Senior class, Digital Engineering Curriculum, Academic Excellence Award of Academic Year 2022",
    ],
  },
  {
    year: "2022",
    titles: [
      "The Runner-Up Student Paper Award, The 17th International Joint Symposium on Artificial Intelligence and Natural Language Processing (iSAI-NLP 2022)",
      "Highest rank of Junior class, Digital Engineering Curriculum, Academic Excellence Award of Academic Year 2021",
      "Winner, SIIT Hackathon 2022, SIIT and Thairun",
    ],
  },
  {
    year: "2021",
    titles: [
      "Highest rank of Sophomore class, Digital Engineering Curriculum, Academic Excellence Award of Academic Year 2020",
    ],
  },
  {
    year: "2019",
    titles: [
      "Second Runner-up, SIIT Hackathon 2019",
      "SIIT 4 Years Continuous Full Scholarship Recipient, Outstanding Student Program (OSP)",
    ],
  },
  {
    year: "2018",
    titles: [
      "First Runner-up, National Software Contest 2018, Student Application Software Category",
      "First and Second Camp, POSN Computer Olympiad Camp, Prince of Songkhla University, Hat Yai Campus",
      "Silver Medal, Web Application Development Competition, National Finals of Student Arts and Crafts Fair 2018",
      "Project Presenter and Participant, Thailand-Japan Student Science Fair (TJ-SSF) 2018",
    ],
  },
  {
    year: "2017",
    titles: [
      "Participant in Japan-East Asia Network of Exchange Students and Youths (JENESYS2017)",
    ],
  },
];

const volunteerExperience = [
  {
    year: "2025",
    titles: [
      "Agoda Fintech CSR Day 2025",
      "Guest Speaker, SIIT Media Club Workshop 2025",
    ],
  },
  {
    year: "2024",
    titles: ["Volunteer, Agoda Tech Camp Day 2024"],
  },
  {
    year: "2023",
    titles: [
      "Instructor, SIIT Photo and Media Club Workshop 2023",
      "Guest Speaker, SIIT Insight Camp 2023",
      "Agoda Fintech CSR Day 2023",
    ],
  },
  {
    year: "2022",
    titles: [
      "Head of Event, SIIT-PCSHS Online Roadshow and Python Workshop 2022",
      "Head of Photographer, SIIT'30 First Meet 2022",
      "Head of Photographer, SIIT Insight Camp 2022",
      "Head Organizer, SIIT Photo Contest 2022: 30th Anniversary of SIIT",
      "Photographer, SIIT Leadership Camp 2022",
      "SIIT Booth Staff, Thammasat University Open House 2022",
      "Student Assistant, SIIT OSP Scholarship Central Examination 2022",
    ],
  },
  {
    year: "2021",
    titles: [
      "President, SIIT Media Club of Academic Year 2021",
      "Head of Student Assistant, SIIT OSP Scholarship Central Examination 2021",
      "Head of Event, SIIT Online Roadshow 2021 EP.1-2",
      "Curriculum Representative, SIIT In-Site Camp 2021",
    ],
  },
  {
    year: "2020",
    titles: [
      "President, SIIT Photo Club of Academic Year 2020",
      "Student Assistant, SIIT OSP Scholarship Central Examination 2020",
      "Head of Event, SIIT-PCSHS Online Talk Show 2020",
      "Photographer, 74th CU-TU Traditional Football Match",
    ],
  },
];

const skill = [
  {
    category: "Languages",
    items: ["Thai (Native)", "English (Professional)"],
  },
  {
    category: "Programming Languages",
    items: [
      "JavaScript",
      "TypeScript",
      "C/C++",
      "Python",
      "Scala",
      "Kotlin",
      "C#",
      "Java",
      "HTML",
      "CSS",
      "SQL",
      "PHP",
      "MATLAB",
    ],
  },
  {
    category: "Frameworks and Tools",
    items: [
      "Git/GitHub/GitLab",
      "Gitlab CI",
      "Bootstrap",
      "React Native",
      "React",
      "Node.js",
      "Express.js",
      "jQuery",
      "MySQL",
      "MongoDB",
      "MS SQL Server",
      "Microsoft Azure",
      "Google Firebase",
      "SpringBoot",
      "Spark ETL",
      "Docker",
      "Kubernetes",
      "Hashicorp Vault",
      "JIRA",
      "Confluence",
      "Grafana",
      "Kafka",
    ],
  },
  {
    category: "Other",
    items: [
      "Photography",
      "Video Editing",
      "Graphic Design",
      "Microsoft Office",
      "Adobe Photoshop",
      "Adobe Premiere Pro",
      "Figma",
      "Event Organization",
      "Public Relations",
      "Presentation",
      "Teaching",
      "Investigation",
    ],
  },
];
