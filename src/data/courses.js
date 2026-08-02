// import {
//   Code2,
//   Smartphone,
//   Gamepad2,
//   ShieldCheck,
//   Brain,
//   LineChart,
//   Terminal,
//   Network,
// } from 'lucide-react';
import web from "../assets/courses/webdevelopment.jpeg";
import app from '../assets/courses/appdevelopment.png';
import game from '../assets/courses/gamedevelopment.png';
import cyber from '../assets/courses/cybersecurity.jpeg';
import ai from '../assets/courses/ai.jpeg';
import py from '../assets/courses/python.jpeg';
import network from '../assets/courses/networking.jpeg';
import ml from '../assets/courses/ml.jpeg';
/**
 * Courses shown in "Explore Our Courses". `from`/`to` drive each card's
 * thumbnail gradient, echoing the reference's per-course color coding.
 */
export const COURSES = [
  {
    id: 'web-development',
    image: web,
    title: 'Web Development',
    description: 'Build modern, responsive websites and web applications from scratch.',
    price: 'Rs. 5,000',

  },
  {
    id: 'app-development',
    image: app,
    title: 'App Development',
    description: 'Create powerful mobile apps for Android and iOS using Flutter.',
    price: 'Rs. 12,000',
    
  },
  {
    id: 'game-development',
    image:game,
    title: 'Game Development',
    description: 'Design and develop engaging 2D & 3D games for multiple platforms.',
    price: 'Rs. 20,000',
    
  },
  {
    id: 'cyber-security',
    image: cyber,
    title: 'Cyber Security',
    description: 'Learn ethical hacking, penetration testing and secure your future.',
    price: 'Rs. 12,000',

  },
  {
    id: 'ai-ml-fundamentals',
    image: ai,
    title: 'AI / ML Fundamentals',
    description: 'Understand AI & ML concepts and build intelligent real-world applications.',
    price: 'Rs. 15,000',
  },
  {
    id: 'ml-model-development',
    image: ml,
    title: 'ML Model Development',
    description: 'Build, train and deploy machine learning models that solve problems.',
    price: 'Rs. 10,000',
    from: 'from-teal-600/40',
    to: 'to-brand-navy-950',
    iconColor: 'text-teal-300',
  },
  {
    id: 'python-programming',
    image: py,
    title: 'Python Programming',
    description: 'Master Python programming from basics to advanced concepts.',
    price: 'Rs. 8,000',
  },
  {
    id: 'networking-essentials',
    image: network,
    title: 'Networking Essentials',
    description: 'Learn computer networks, TCP/IP, routing, switching and more.',
    price: 'Rs. 7,000',
    
  },
];
