export const PROJECTS = [
  {
    id: 'bowling-biomechanics',
    title: 'Bowling Biomechanics and Injury-Risk Estimator',
    description:
      'A phone-video-based early-warning system for fast-bowler injury risk, intended to make basic biomechanics insights more accessible to school and club bowlers. It is not a medical test.',
    highlights: [
      'Analyzes side-on phone video to locate body points and measure indicators such as front-knee bend and body twist.',
      'Presents a low, moderate or high risk level and the contributing reasons on a simple web screen for coaches.',
      'No ready dataset was available, so a project dataset needs to be built by recording bowlers.',
    ],
    meta: [
      { label: 'Technologies', value: 'Python, React, Node.js, MongoDB' },
      { label: 'Status', value: 'In progress' },
    ],
    featured: true,
  },
  {
    id: 'task-me',
    title: 'TASK-ME Task Management System',
    description:
      'A cloud-based task management system for individuals and teams to organize, assign and track daily tasks and project activities in one place.',
    highlights: [
      'Enables real-time collaboration, task assignment, activity updates and progress monitoring for administrators and team members.',
      'Includes task prioritization, deadline tracking, automated reminders and workload management.',
      'Designed to improve coordination and reduce missed deadlines and communication gaps.',
    ],
    meta: [{ label: 'Technologies', value: 'MongoDB, Express.js, React.js, Node.js (MERN)' }],
  },
  {
    id: 'sleepsense',
    title: 'SleepSense: Sleep Quality Predictor from Morning Face',
    description:
      'A local web app that uses a morning selfie to estimate a sleep score (0–100), sleep hours and recovery level. It is a proof-of-concept for fatigue estimation, not real sleep measurement.',
    highlights: [
      'Pipeline: Kaggle MRL Eye Dataset images → OpenCV preprocessing (224×224, normalized) → EfficientNetB0 with a custom head.',
      'The model produces sleep-score and sleep-hours estimates, then presents them through a Streamlit interface.',
      'The dataset labels only eyes open or closed; these are mapped to proxy values of 80 / 7.5 hours and 30 / 4.5 hours respectively.',
    ],
    meta: [
      {
        label: 'Technologies',
        value:
          'Python 3.11, TensorFlow/Keras, EfficientNetB0, OpenCV, NumPy, Scikit-learn, Matplotlib, Streamlit',
      },
      { label: 'Dataset', value: 'Kaggle MRL Eye Dataset (Open_Eyes / Closed_Eyes)' },
      { label: 'Development tool', value: 'Antigravity (AI-assisted IDE)' },
    ],
  },
  {
    id: 'cricket-scoreboard-simulator',
    title: 'Cricket Scoreboard Simulator v2',
    description:
      'A local full-stack cricket match simulator and scorecard manager that runs a five-over, two-innings match ball by ball.',
    highlights: [
      'Sets up two teams of 11 players and tracks runs, wickets, overs, run rate, striker scores and fall of wickets.',
      'Determines the winner or a draw, saves completed matches to MongoDB, and provides match history and a player leaderboard.',
    ],
    meta: [
      {
        label: 'Frontend',
        value: 'React 18, React Router, Axios, Vite',
      },
      {
        label: 'Backend',
        value: 'Node.js, Express, Mongoose, CORS, MongoDB',
      },
    ],
  },
];
