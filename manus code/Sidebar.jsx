import React from 'react';
import { 
  User, 
  Briefcase, 
  GraduationCap, 
  BookOpen, 
  FolderOpen, 
  BarChart3,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Twitter,
  Download
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Sidebar = ({ isOpen, onClose, isMobile, isDesktopCollapsed }) => {
  const navigationItems = [
    { id: 'hero', label: 'Início', icon: User },
    { id: 'experience', label: 'Experiência', icon: Briefcase },
    { id: 'education', label: 'Formação', icon: GraduationCap },
    { id: 'courses', label: 'Cursos', icon: BookOpen },
    { id: 'projects', label: 'Projetos', icon: FolderOpen },
    { id: 'metrics', label: 'Conquistas', icon: BarChart3 },
  ];

  const contactInfo = [
    { icon: Mail, label: 'contato@email.com', href: 'mailto:contato@email.com' },
    { icon: Phone, label: '+55 (11) 99999-9999', href: 'tel:+5511999999999' },
    { icon: MapPin, label: 'São Paulo, SP', href: '#' },
  ];

  const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      if (isMobile) {
        onClose();
      }
    }
  };

  // Determinar se deve mostrar a sidebar
  const shouldShow = isMobile ? isOpen : !isDesktopCollapsed;

  return (
    <>
      <aside className={`
        fixed top-0 left-0 h-full portfolio-gradient z-40 transform transition-all duration-300 ease-in-out
        ${isMobile 
          ? `w-80 ${isOpen ? 'translate-x-0' : '-translate-x-full'}` 
          : `${isDesktopCollapsed ? 'w-0 -translate-x-full' : 'w-80 translate-x-0'}`
        }
      `}>
        <div className={`flex flex-col h-full p-6 overflow-y-auto transition-opacity duration-300 ${
          shouldShow ? 'opacity-100' : 'opacity-0'
        }`}>
          {/* Profile Section */}
          <div className="text-center mb-8 animate-fade-in-up">
            <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent p-1">
              <div className="w-full h-full rounded-full bg-muted flex items-center justify-center">
                <User className="w-16 h-16 text-primary" />
              </div>
            </div>
            <h1 className="text-2xl font-bold text-white mb-2 font-['Poppins']">
              Seu Nome
            </h1>
            <p className="text-muted-foreground text-sm mb-4">
              Desenvolvedor Full Stack
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Especialista em criar soluções inovadoras e experiências digitais excepcionais
            </p>
          </div>

          {/* Navigation */}
          <nav className="mb-8">
            <ul className="space-y-2">
              {navigationItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <li key={item.id} className="animate-slide-in-left" style={{ animationDelay: `${index * 0.1}s` }}>
                    <button
                      onClick={() => scrollToSection(item.id)}
                      className="w-full flex items-center space-x-3 px-4 py-3 text-left text-white hover:bg-white/10 rounded-lg transition-all duration-200 hover:translate-x-2 group"
                    >
                      <Icon className="w-5 h-5 text-primary group-hover:text-white transition-colors" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Contact Info */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Contato
            </h3>
            <div className="space-y-3">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <a
                    key={index}
                    href={contact.href}
                    className="flex items-center space-x-3 text-muted-foreground hover:text-white transition-colors duration-200 group"
                  >
                    <Icon className="w-4 h-4 text-primary group-hover:text-white transition-colors" />
                    <span className="text-sm">{contact.label}</span>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Social Links */}
          <div className="mb-8">
            <h3 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">
              Redes Sociais
            </h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/10 rounded-lg hover:bg-primary transition-all duration-200 hover:scale-110 group"
                    aria-label={social.label}
                  >
                    <Icon className="w-5 h-5 text-white group-hover:text-white" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Download CV Button */}
          <div className="mt-auto">
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-3 glow-effect"
              onClick={() => {
                // Implementar download do CV
                console.log('Download CV');
              }}
            >
              <Download className="w-4 h-4 mr-2" />
              Download CV
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

