export const mockData = {
    stats: {
      totalDistricts: 4,
      totalOfficers: 31,
      totalIssues: 364,
      resolvedIssues: 287,
      pendingIssues: 77,
      resolutionRate: 79
    },
  
    districts: [
      { id: 1, name: 'Accra Metropolitan', region: 'Greater Accra', officers: 12, issues: 145, status: 'active' },
      { id: 2, name: 'Kumasi Metropolitan', region: 'Ashanti', officers: 8, issues: 98, status: 'active' },
      { id: 3, name: 'Tema Metropolitan', region: 'Greater Accra', officers: 6, issues: 67, status: 'active' },
      { id: 4, name: 'Cape Coast Metropolitan', region: 'Central', officers: 5, issues: 54, status: 'active' }
    ],
  
    officers: [
      { id: 1, name: 'Kwame Mensah', email: 'kwame.mensah@accra.gov.gh', district: 'Accra Metropolitan', department: 'Administration', staffId: 'AMA-2025-001', status: 'active', createdAt: '2025-01-15' },
      { id: 2, name: 'Abena Osei', email: 'abena.osei@accra.gov.gh', district: 'Accra Metropolitan', department: 'Sanitation', staffId: 'AMA-2025-002', status: 'active', createdAt: '2025-02-20' },
      { id: 3, name: 'Kofi Boateng', email: 'kofi.boateng@kumasi.gov.gh', district: 'Kumasi Metropolitan', department: 'Water', staffId: 'KMA-2025-001', status: 'active', createdAt: '2025-03-10' },
      { id: 4, name: 'Ama Darko', email: 'ama.darko@tema.gov.gh', district: 'Tema Metropolitan', department: 'Roads', staffId: 'TMA-2025-001', status: 'active', createdAt: '2025-03-15' }
    ],
  
    issues: [
      {
        id: 1,
        title: 'Indiscriminate waste dumping',
        description: 'Large pile of rubbish dumped near main market entrance causing health hazard',
        category: 'Sanitation',
        district: 'Accra Metropolitan',
        location: 'Makola Market, Accra',
        status: 'pending',
        priority: 'high',
        reportedDate: '2025-11-10T09:30:00',
        reportedBy: 'Anonymous',
        assignedTo: null,
        images: ['https://images.unsplash.com/photo-1530587191325-3db32d826c18?w=400'],
        views: 234,
        comments: 12
      },
      {
        id: 2,
        title: 'Broken water pipeline flooding street',
        description: 'Main water pipeline burst causing severe flooding and disrupting traffic',
        category: 'Water',
        district: 'Accra Metropolitan',
        location: 'Osu, Accra',
        status: 'in-progress',
        priority: 'high',
        reportedDate: '2025-11-09T14:15:00',
        reportedBy: 'Anonymous',
        assignedTo: 'Water Department',
        images: ['https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400'],
        views: 189,
        comments: 8
      },
      {
        id: 3,
        title: 'Non-functioning streetlight',
        description: 'Streetlight has been out for 2 weeks making area unsafe at night',
        category: 'Security',
        district: 'Kumasi Metropolitan',
        location: 'Adum, Kumasi',
        status: 'resolved',
        priority: 'medium',
        reportedDate: '2025-11-01T18:45:00',
        reportedBy: 'Anonymous',
        assignedTo: 'Electrical Unit',
        resolvedDate: '2025-11-08T16:30:00',
        images: ['https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=400'],
        views: 156,
        comments: 5
      }
    ],
  
    departments: [
      'Administration',
      'Sanitation Department',
      'Water Department',
      'Roads Department',
      'Electrical Unit',
      'Security Unit'
    ]
  };