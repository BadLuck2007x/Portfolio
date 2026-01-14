import {  Star, Code, Smartphone, Server, Terminal, LayoutGrid } from 'lucide-react'; 
import ProjectManager from './Project';

const Categories = [
  { id: 'all', name: 'All Apps', icon: LayoutGrid, color: 'accent', count: ProjectManager.length },
  { id: 'featured', name: 'Featured', icon: Star, color: 'accent', count: ProjectManager.filter(p => p.featured).length },
  { id: 'Web Development', name: 'Web Apps', icon: Code, color: 'accent', count: ProjectManager.filter(p => p.category === 'Web Development').length },
  { id: 'Android Development', name: 'Android Apps', icon: Smartphone, color: 'accent', count: ProjectManager.filter(p => p.category === 'Android Development').length },
  { id: 'Backend Development', name: 'Backend & APIs', icon: Server, color: 'accent', count: ProjectManager.filter(p => p.category === 'Backend Development').length },
  { id: 'Terminal Tools', name: 'Terminal Tools', icon: Terminal, color: 'accent', count: ProjectManager.filter(p => p.category === 'Terminal Tools').length }
];

export default Categories;