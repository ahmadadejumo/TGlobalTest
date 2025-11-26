export type ConsultationNote = {
  id: string;
  title: string;
  date: string; // ISO or simple
  content: string;
};

export type Patient = {
  id: string;
  name: string;
  gender: 'Male' | 'Female' | 'Other';
  age: number;
  phone?: string;
  email?: string;
  avatarUrl: string;
  lastAppointment?: string;
  upcoming?: string;
  notes?: ConsultationNote[];
};

export const DUMMY_PATIENTS: Patient[] = [
  {
    id: 'p1',
    name: 'John Smith',
    gender: 'Male',
    age: 35,
    phone: '(319) 555-0115',
    email: 'smith.johnny@gmail.com',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
    lastAppointment: '2024-11-26',
    upcoming: '2024-11-30',
    notes: [
      {
        id: 'n1',
        title: 'Getting better',
        date: '2024-11-26',
        content:
          'Patient reports improved glucose control. A1C decreased from 7.2 to 6.8. Maintaining current medication regimen. Encouraged continued dietary compliance and regular exercise.',
      },
      {
        id: 'n2',
        title: 'Follow up',
        date: '2024-05-26',
        content:
          'Reviewed labs. Patient doing well. Reinforced adherence. Next review in 3 months.',
      },
    ],
  },
  {
    id: 'p2',
    name: 'Leslie Alexander',
    gender: 'Male',
    age: 35,
    phone: '(212) 555-0198',
    email: 'leslie.alexander@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=800&q=80',
    lastAppointment: '2024-10-10',
    upcoming: '2024-12-05',
    notes: [
      {
        id: 'n3',
        title: 'Medication review',
        date: '2024-10-10',
        content:
          'Adjusted dose of antihypertensive. Advised monitoring blood pressure daily for a week and report any dizziness.',
      },
      {
        id: 'n4',
        title: 'Lifestyle counselling',
        date: '2024-07-02',
        content:
          'Discussed diet and exercise. Provided handout on low-sodium diet and set goals for weekly walks.',
      },
    ],
  },
  {
    id: 'p3',
    name: 'Savannah Nguyen',
    gender: 'Female',
    age: 28,
    phone: '(415) 555-0123',
    email: 'savannah.nguyen@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&q=80',
    lastAppointment: '2024-08-05',
    upcoming: '2024-12-20',
    notes: [
      {
        id: 'n5',
        title: 'Allergy assessment',
        date: '2024-09-15',
        content:
          'Confirmed seasonal allergy pattern. Started intranasal steroid and antihistamine PRN. Return if symptoms persist.',
      },
      {
        id: 'n6',
        title: 'Skin rash',
        date: '2024-06-20',
        content:
          'Topical steroid cream prescribed. Advised to avoid suspected irritants and use emollients twice daily.',
      },
    ],
  },
  {
    id: 'p4',
    name: 'Kathryn Murphy',
    gender: 'Female',
    age: 42,
    phone: '(617) 555-0147',
    email: 'kathryn.murphy@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=800&q=80',
    lastAppointment: '2024-08-05',
    upcoming: '2024-12-20',
    notes: [
      {
        id: 'n7',
        title: 'Routine check',
        date: '2024-08-05',
        content:
          'BP stable, cholesterol slightly elevated. Discussed diet changes and repeat labs in 3 months.',
      },
      {
        id: 'n8',
        title: 'Vaccination',
        date: '2024-03-10',
        content:
          'Administered seasonal flu vaccine. No immediate adverse reactions. Provided vaccination card.',
      },
    ],
  },
  {
    id: 'p5',
    name: 'Theresa Webb',
    gender: 'Female',
    age: 31,
    phone: '(305) 555-0172',
    email: 'theresa.webb@example.com',
    avatarUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=80',
    lastAppointment: '2024-08-05',
    upcoming: '2024-12-20',
    notes: [
      {
        id: 'n9',
        title: 'Initial consult',
        date: '2024-05-18',
        content:
          'New patient intake completed. Ordered baseline bloodwork and scheduled follow-up after results.',
      },
      {
        id: 'n10',
        title: 'Dietary guidance',
        date: '2024-02-11',
        content:
          'Discussed nutritional needs and provided sample meal plan to support weight management goals.',
      },
    ],
  },
];
