import React, { useState } from 'react';
import { ExternalLink, Github, Eye, X, Calendar, Users, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      category: 'fullstack',
      description: 'Plataforma completa de e-commerce com painel administrativo, sistema de pagamentos e gestão de estoque.',
      longDescription: 'Uma plataforma de e-commerce robusta e escalável desenvolvida com React no frontend e Node.js no backend. Inclui funcionalidades avançadas como sistema de recomendações, analytics em tempo real, integração com múltiplos gateways de pagamento e dashboard administrativo completo.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Stripe'],
      liveUrl: 'https://ecommerce-demo.com',
      githubUrl: 'https://github.com/user/ecommerce',
      year: '2024',
      duration: '4 meses',
      team: '5 pessoas',
      role: 'Tech Lead',
      achievements: [
        'Processamento de 10k+ transações mensais',
        'Tempo de carregamento < 2 segundos',
        'Taxa de conversão aumentou 35%',
        'Sistema de cache reduziu custos em 40%'
      ],
      challenges: [
        'Otimização de performance para alto volume',
        'Integração com múltiplos sistemas de pagamento',
        'Implementação de sistema de recomendações'
      ]
    },
    {
      id: 2,
      title: 'Task Management App',
      category: 'frontend',
      description: 'Aplicativo de gerenciamento de tarefas com interface moderna e funcionalidades colaborativas.',
      longDescription: 'Aplicativo de produtividade desenvolvido com React e TypeScript, focado em experiência do usuário e colaboração em equipe. Inclui funcionalidades como drag-and-drop, notificações em tempo real, integração com calendário e relatórios de produtividade.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Socket.io'],
      liveUrl: 'https://taskapp-demo.com',
      githubUrl: 'https://github.com/user/taskapp',
      year: '2024',
      duration: '2 meses',
      team: '3 pessoas',
      role: 'Frontend Lead',
      achievements: [
        'Interface 100% responsiva',
        'Animações fluidas e intuitivas',
        'Colaboração em tempo real',
        'PWA com funcionalidades offline'
      ],
      challenges: [
        'Sincronização em tempo real',
        'Otimização de animações',
        'Implementação de PWA'
      ]
    },
    {
      id: 3,
      title: 'API Gateway Microservices',
      category: 'backend',
      description: 'Gateway de APIs para arquitetura de microserviços com autenticação, rate limiting e monitoramento.',
      longDescription: 'Sistema de gateway robusto para gerenciar comunicação entre microserviços. Implementa padrões de circuit breaker, rate limiting, autenticação JWT, logging centralizado e métricas de performance. Desenvolvido com foco em alta disponibilidade e escalabilidade.',
      image: '/api/placeholder/600/400',
      technologies: ['Node.js', 'Express', 'Redis', 'Docker', 'Kubernetes', 'Prometheus'],
      liveUrl: null,
      githubUrl: 'https://github.com/user/api-gateway',
      year: '2023',
      duration: '3 meses',
      team: '4 pessoas',
      role: 'Backend Architect',
      achievements: [
        'Suporte a 1M+ requests/dia',
        'Latência média < 50ms',
        'Uptime de 99.9%',
        'Redução de 60% no tempo de resposta'
      ],
      challenges: [
        'Implementação de circuit breaker',
        'Balanceamento de carga dinâmico',
        'Monitoramento e alertas'
      ]
    },
    {
      id: 4,
      title: 'Data Visualization Dashboard',
      category: 'frontend',
      description: 'Dashboard interativo para visualização de dados com gráficos dinâmicos e filtros avançados.',
      longDescription: 'Dashboard analítico desenvolvido para visualização de grandes volumes de dados. Inclui gráficos interativos, filtros dinâmicos, exportação de relatórios e atualização em tempo real. Otimizado para performance com virtualização de dados.',
      image: '/api/placeholder/600/400',
      technologies: ['React', 'D3.js', 'Chart.js', 'WebSocket', 'Material-UI'],
      liveUrl: 'https://dashboard-demo.com',
      githubUrl: 'https://github.com/user/dashboard',
      year: '2023',
      duration: '2.5 meses',
      team: '2 pessoas',
      role: 'Full Stack Developer',
      achievements: [
        'Visualização de 100k+ pontos de dados',
        'Atualização em tempo real',
        'Interface altamente interativa',
        'Exportação em múltiplos formatos'
      ],
      challenges: [
        'Performance com grandes datasets',
        'Sincronização de dados em tempo real',
        'Responsividade em diferentes telas'
      ]
    },
    {
      id: 5,
      title: 'Mobile Banking App',
      category: 'mobile',
      description: 'Aplicativo bancário mobile com funcionalidades completas de transações e segurança avançada.',
      longDescription: 'Aplicativo bancário desenvolvido com React Native, incluindo funcionalidades como transferências, pagamentos, investimentos e carteira digital. Implementa múltiplas camadas de segurança, biometria e criptografia end-to-end.',
      image: '/api/placeholder/600/400',
      technologies: ['React Native', 'TypeScript', 'Firebase', 'Biometrics', 'Crypto'],
      liveUrl: null,
      githubUrl: null,
      year: '2023',
      duration: '6 meses',
      team: '8 pessoas',
      role: 'Mobile Developer',
      achievements: [
        'Autenticação biométrica',
        'Criptografia end-to-end',
        'Interface intuitiva',
        'Compliance com regulamentações'
      ],
      challenges: [
        'Implementação de segurança bancária',
        'Otimização de performance',
        'Testes de segurança extensivos'
      ]
    },
    {
      id: 6,
      title: 'AI Content Generator',
      category: 'ai',
      description: 'Plataforma de geração de conteúdo usando IA com interface intuitiva e múltiplos formatos de saída.',
      longDescription: 'Plataforma que utiliza modelos de IA para geração automática de conteúdo. Inclui geração de textos, imagens, códigos e traduções. Interface moderna com preview em tempo real e sistema de templates personalizáveis.',
      image: '/api/placeholder/600/400',
      technologies: ['Python', 'FastAPI', 'OpenAI API', 'React', 'PostgreSQL'],
      liveUrl: 'https://ai-content-demo.com',
      githubUrl: 'https://github.com/user/ai-content',
      year: '2024',
      duration: '3 meses',
      team: '3 pessoas',
      role: 'AI Engineer',
      achievements: [
        'Integração com múltiplas APIs de IA',
        'Sistema de templates dinâmicos',
        'Preview em tempo real',
        'Otimização de custos de API'
      ],
      challenges: [
        'Otimização de prompts',
        'Gerenciamento de rate limits',
        'Qualidade e consistência do conteúdo'
      ]
    }
  ];

  const categories = [
    { id: 'all', label: 'Todos', count: projects.length },
    { id: 'fullstack', label: 'Full Stack', count: projects.filter(p => p.category === 'fullstack').length },
    { id: 'frontend', label: 'Frontend', count: projects.filter(p => p.category === 'frontend').length },
    { id: 'backend', label: 'Backend', count: projects.filter(p => p.category === 'backend').length },
    { id: 'mobile', label: 'Mobile', count: projects.filter(p => p.category === 'mobile').length },
    { id: 'ai', label: 'AI/ML', count: projects.filter(p => p.category === 'ai').length },
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const openModal = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="projects" className="py-20 px-4 bg-muted/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Poppins']">
            Meus <span className="text-gradient">Projetos</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Uma seleção dos meus trabalhos mais significativos, demonstrando 
            expertise técnica e capacidade de resolver problemas complexos.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={activeFilter === category.id ? "default" : "outline"}
              onClick={() => setActiveFilter(category.id)}
              className={`px-6 py-2 font-semibold transition-all duration-300 ${
                activeFilter === category.id
                  ? 'bg-primary text-white glow-effect'
                  : 'border-primary/30 text-primary hover:bg-primary/10'
              }`}
            >
              {category.label}
              <span className="ml-2 px-2 py-0.5 bg-primary/20 text-xs rounded-full">
                {category.count}
              </span>
            </Button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                variants={cardVariants}
                layout
                className="portfolio-card rounded-xl overflow-hidden group cursor-pointer"
                onClick={() => openModal(project)}
              >
                {/* Project Image */}
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <div className="text-6xl font-bold text-primary/20">
                      {project.title.charAt(0)}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded border border-primary/30"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 bg-muted text-muted-foreground text-xs font-medium rounded">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex items-center gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-white transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-white transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <Github className="w-4 h-4" />
                      </a>
                    )}
                    <span className="text-xs text-muted-foreground ml-auto">
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={closeModal}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-card rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b border-border">
                  <h3 className="text-2xl font-bold text-white">
                    {selectedProject.title}
                  </h3>
                  <button
                    onClick={closeModal}
                    className="text-muted-foreground hover:text-white transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6">
                  {/* Project Meta */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      {selectedProject.year} • {selectedProject.duration}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Users className="w-4 h-4 mr-2 text-primary" />
                      {selectedProject.team} • {selectedProject.role}
                    </div>
                    <div className="flex items-center gap-4">
                      {selectedProject.liveUrl && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-white transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                      {selectedProject.githubUrl && (
                        <a
                          href={selectedProject.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-primary hover:text-white transition-colors"
                        >
                          <Github className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {selectedProject.longDescription}
                  </p>

                  {/* Technologies */}
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Tecnologias:</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded border border-primary/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3 flex items-center">
                      <Award className="w-4 h-4 mr-2 text-primary" />
                      Principais Conquistas:
                    </h4>
                    <ul className="space-y-2">
                      {selectedProject.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start text-sm text-muted-foreground">
                          <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Challenges */}
                  <div>
                    <h4 className="text-white font-semibold mb-3">Desafios Técnicos:</h4>
                    <ul className="space-y-2">
                      {selectedProject.challenges.map((challenge, i) => (
                        <li key={i} className="flex items-start text-sm text-muted-foreground">
                          <span className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          {challenge}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;

