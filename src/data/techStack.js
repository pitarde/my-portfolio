// Every logo in src/assets/tech, by file name: icons.react is react.svg.
const files = import.meta.glob('../assets/tech/*.svg', { eager: true, import: 'default' });
const icons = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.split('/').pop().replace('.svg', ''), url]),
);

export const techStack = [
  {
    title: 'Front end',
    items: [
      { name: 'HTML', icon: icons.html },
      { name: 'CSS', icon: icons.css },
      { name: 'JavaScript', icon: icons.javascript },
      { name: 'React', icon: icons.react },
      { name: 'Tailwind CSS', icon: icons.tailwind },
      { name: 'Vite', icon: icons.vite },
    ],
  },
  {
    title: 'Back end',
    items: [
      { name: 'Firebase', icon: icons.firebase },
      { name: 'Supabase', icon: icons.supabase },
      { name: 'Cloudflare Workers', icon: icons.workers },
    ],
  },
  {
    title: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: icons.postgresql },
      { name: 'Cloud Firestore', icon: icons.firestore },
      { name: 'Firebase Realtime Database', icon: icons.firebase },
      { name: 'SQLite and Room', icon: icons.sqlite },
    ],
  },
  {
    title: 'Mobile',
    items: [
      { name: 'Kotlin', icon: icons.kotlin },
      { name: 'Jetpack Compose', icon: icons.compose },
      { name: 'Flutter', icon: icons.flutter },
      { name: 'Dart', icon: icons.dart },
    ],
  },
  {
    title: 'Data and machine learning',
    items: [
      { name: 'Python', icon: icons.python },
      { name: 'TensorFlow', icon: icons.tensorflow },
      { name: 'MediaPipe', icon: icons.mediapipe },
      { name: 'Power BI', icon: icons.powerbi },
      { name: 'Excel', icon: icons.excel },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git', icon: icons.git },
      { name: 'GitHub', icon: icons.github },
      { name: 'GitHub Actions', icon: icons.actions },
      { name: 'Android Studio', icon: icons.androidstudio },
      { name: 'VS Code', icon: icons.vscode },
    ],
  },
];
