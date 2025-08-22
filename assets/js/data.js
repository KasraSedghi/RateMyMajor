window.RMM = window.RMM || {}

RMM.colleges = [
	{ id: '1', name: 'University of Maryland College Park', slug: 'umd-college-park', type: 'PUBLIC', location: 'College Park, MD', website: 'https://www.umd.edu', inStateAcceptanceRate: 47, outOfStateAcceptanceRate: 44, totalApplicants: 41000, applicationDeadline: 'Jan 20, 2024' },
	{ id: '2', name: 'Johns Hopkins University', slug: 'johns-hopkins', type: 'PRIVATE', location: 'Baltimore, MD', website: 'https://www.jhu.edu', overallAcceptanceRate: 11, totalApplicants: 33000, applicationDeadline: 'Jan 3, 2024' },
	{ id: '3', name: 'University of Maryland Baltimore County', slug: 'umbc', type: 'PUBLIC', location: 'Baltimore, MD', website: 'https://www.umbc.edu', inStateAcceptanceRate: 60, outOfStateAcceptanceRate: 58, totalApplicants: 12000, applicationDeadline: 'Feb 1, 2024' }
]

RMM.majorsByCollege = {
   '1': [
	   { id: 'm1', name: 'Computer Science', slug: 'computer-science', rating: 4.4, difficulty: 4.2, roi: 4.6, jobs: 4.8, salary: 95000, gradRate: 85, clubs: ['ACM', 'Women in CS', 'Cybersecurity Club', 'Hackathon Club'] },
	   { id: 'm2', name: 'Electrical Engineering', slug: 'electrical-engineering', rating: 4.1, difficulty: 4.5, roi: 4.2, jobs: 4.3, salary: 87000, gradRate: 82, clubs: ['IEEE', 'Robotics Club', 'Electronics Society'] },
	   { id: 'm5', name: 'Biology', slug: 'biology', rating: 4.0, difficulty: 3.8, roi: 4.0, jobs: 4.1, salary: 60000, gradRate: 80, clubs: ['Bio Club', 'Pre-Med Society'] }
   ],
   '2': [
	   { id: 'm3', name: 'Computer Science', slug: 'computer-science', rating: 4.6, difficulty: 4.7, roi: 4.7, jobs: 4.9, salary: 112000, gradRate: 95, clubs: ['HopHacks', 'CS Society', 'AI Research Group'] },
	   { id: 'm6', name: 'Biology', slug: 'biology', rating: 4.3, difficulty: 4.0, roi: 4.2, jobs: 4.5, salary: 65000, gradRate: 88, clubs: ['Neuro Club', 'Bio Research Group'] }
   ],
   '3': [
	   { id: 'm4', name: 'Computer Science', slug: 'computer-science', rating: 4.2, difficulty: 4.0, roi: 4.4, jobs: 4.5, salary: 82000, gradRate: 78, clubs: ['CWIT', 'Game Dev Club', 'Cybersecurity Team'] },
	   { id: 'm7', name: 'Biology', slug: 'biology', rating: 3.9, difficulty: 3.5, roi: 3.8, jobs: 4.0, salary: 58000, gradRate: 75, clubs: ['BioSociety', 'Health Careers Club'] },
	   { id: 'm8', name: 'Engineering', slug: 'engineering', rating: 4.0, difficulty: 4.3, roi: 4.1, jobs: 4.2, salary: 85000, gradRate: 80, clubs: ['Engineering Club', 'Robotics Team'] }
   ]
}


