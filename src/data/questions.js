// IT Professional Trivia — question bank
// Each question: id, category, prompt, 4 options, index of correct option, explanation.

export const CATEGORIES = [
  { key: 'Networking', icon: 'network' },
  { key: 'Security', icon: 'lock' },
  { key: 'Databases', icon: 'database' },
  { key: 'Cloud', icon: 'cloud' },
  { key: 'OS & CLI', icon: 'terminal' },
  { key: 'Programming', icon: 'code' },
]

export const QUESTIONS = [
  {
    id: 'osi-model',
    cat: 'Networking',
    q: 'What does OSI stand for in the OSI networking model?',
    options: ['Open Systems Interconnection', 'Operating System Interface', 'Open Source Infrastructure', 'Optical Signal Integration'],
    answer: 0,
    exp: 'The OSI model (Open Systems Interconnection) is a conceptual framework with 7 layers used to describe network communication.',
  },
  {
    id: 'https-port',
    cat: 'Networking',
    q: 'Which port does HTTPS use by default?',
    options: ['80', '8080', '443', '22'],
    answer: 2,
    exp: 'HTTPS uses port 443 by default, while HTTP uses port 80. Port 22 is used by SSH.',
  },
  {
    id: 'sql-injection',
    cat: 'Security',
    q: 'What is a SQL injection attack?',
    options: ['Injecting malicious SQL code into input fields to manipulate a database', 'Inserting rows directly into a database table', 'A method to speed up SQL queries', 'Encrypting SQL database files'],
    answer: 0,
    exp: 'SQL injection exploits vulnerabilities where user input is embedded directly in SQL queries without sanitization, allowing attackers to manipulate the database.',
  },
  {
    id: 'iaas',
    cat: 'Cloud',
    q: 'In cloud computing, what does IaaS stand for?',
    options: ['Internet as a Service', 'Infrastructure as a Service', 'Integration as a Service', 'Isolation as a Service'],
    answer: 1,
    exp: 'IaaS (Infrastructure as a Service) provides virtualized computing resources over the internet — servers, storage, networking — without managing physical hardware.',
  },
  {
    id: 'stack-lifo',
    cat: 'Programming',
    q: 'Which data structure follows LIFO (Last In, First Out) order?',
    options: ['Queue', 'Linked list', 'Stack', 'Hash table'],
    answer: 2,
    exp: 'A Stack follows LIFO — the last element added is the first to be removed. A Queue follows FIFO (First In, First Out).',
  },
  {
    id: 'dns',
    cat: 'Networking',
    q: 'What does DNS stand for and what does it do?',
    options: ['Data Network Security — encrypts traffic', 'Domain Name System — translates domain names to IP addresses', 'Dynamic Node Service — assigns dynamic IPs', 'Distributed Network Storage — stores files'],
    answer: 1,
    exp: 'DNS (Domain Name System) acts like a phonebook for the internet, converting human-readable domain names (e.g. google.com) into IP addresses.',
  },
  {
    id: 'firewall',
    cat: 'Security',
    q: 'What is the purpose of a firewall?',
    options: ['Increase internet speed', 'Compress network traffic', 'Monitor and filter incoming/outgoing traffic based on rules', 'Back up network data'],
    answer: 2,
    exp: 'A firewall monitors and controls network traffic based on predefined security rules, acting as a barrier between trusted and untrusted networks.',
  },
  {
    id: 'chmod',
    cat: 'OS & CLI',
    q: "In Linux, what does the command 'chmod 755 file.sh' do?",
    options: ['Deletes the file', 'Gives owner full access, others read and execute only', 'Encrypts the file', 'Moves the file to /usr/bin'],
    answer: 1,
    exp: 'chmod 755 sets permissions: owner gets read(4)+write(2)+execute(1)=7, group and others get read(4)+execute(1)=5. So the owner can do everything, others can read and run it.',
  },
  {
    id: 'pk-fk',
    cat: 'Databases',
    q: 'What is the difference between a primary key and a foreign key in a relational database?',
    options: ['They are the same thing', 'Primary key uniquely identifies a row; foreign key references a primary key in another table', 'Foreign key is always an integer; primary key can be any type', 'Primary key is optional; foreign key is required'],
    answer: 1,
    exp: 'A primary key uniquely identifies each record in a table. A foreign key in one table points to the primary key in another, creating a relationship between the two tables.',
  },
  {
    id: 'containerization',
    cat: 'Cloud',
    q: "What does 'containerization' mean in software development?",
    options: ['Packaging code into ZIP archives', 'Running apps in isolated environments with their own dependencies using tools like Docker', 'Using a CDN to distribute static files', 'Splitting a monolith into microservices'],
    answer: 1,
    exp: 'Containerization bundles an application and all its dependencies into a lightweight, portable container (e.g. Docker). This ensures it runs consistently across any environment.',
  },
]

export const QUESTION_TIME = 20 // seconds per question
