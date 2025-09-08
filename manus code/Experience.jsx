import React, { useState } from 'react';
import { Calendar, MapPin, ExternalLink, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Experience = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [selectedExperience, setSelectedExperience] = useState(null);

  const experiences = [
    {
      id: 1,
      title: 'Desenvolvedor Full Stack Sênior',
      company: 'Tech Solutions Inc.',
      location: 'São Paulo, SP',
      period: '2022 - Presente',
      year: '2022',
      description: 'Liderança técnica no desenvolvimento de aplicações web escaláveis usando React, Node.js e AWS. Responsável por arquitetar soluções que atendem mais de 100k usuários diários.',
      achievements: [
        'Reduziu tempo de carregamento em 40% através de otimizações',
        'Implementou arquitetura de microserviços',
        'Liderou equipe de 5 desenvolvedores',
        'Aumentou cobertura de testes para 95%'
      ],
      technologies: ['React', 'Node.js', 'AWS', 'PostgreSQL', 'Docker'],
      link: 'https://techsolutions.com'
    },
    {
      id: 2,
      title: 'Desenvolvedor Frontend',
      company: 'Digital Agency Pro',
      location: 'São Paulo, SP',
      period: '2020 - 2022',
      year: '2020',
      description: 'Desenvolvimento de interfaces modernas e responsivas para clientes de diversos segmentos. Foco em performance, acessibilidade e experiência do usuário.',
      achievements: [
        'Desenvolveu 15+ projetos de alta qualidade',
        'Implementou design system da empresa',
        'Melhorou métricas de UX em 60%',
        'Mentoria de desenvolvedores júnior'
      ],
      technologies: ['React', 'Vue.js', 'TypeScript', 'Sass', 'Figma'],
      link: 'https://digitalagencypro.com'
    },
    {
      id: 3,
      title: 'Desenvolvedor Web Júnior',
      company: 'StartupTech',
      location: 'São Paulo, SP',
      period: '2019 - 2020',
      year: '2019',
      description: 'Primeiro contato profissional com desenvolvimento web. Participação ativa no desenvolvimento de MVP e features para plataforma de e-commerce.',
      achievements: [
        'Desenvolveu sistema de pagamentos',
        'Criou dashboard administrativo',
        'Implementou testes automatizados',
        'Participou de code reviews'
      ],
      technologies: ['JavaScript', 'PHP', 'MySQL', 'Bootstrap', 'Git'],
      link: 'https://startuptech.com'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: {
        duration: 0.3,
        ease: "easeOut"
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  };

  const openModal = (experience) => {
    setSelectedExperience(experience);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedExperience(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="experience" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Poppins']">
            Experiência <span className="text-gradient">Profissional</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Uma jornada de crescimento contínuo, sempre buscando excelência técnica 
            e soluções inovadoras que fazem a diferença.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="relative"
        >
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className={`relative flex items-center mb-16 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}
            >
              {/* Timeline Dot */}
              <div className="absolute left-8 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10 glow-effect"></div>

              {/* Year Bridge */}
              <div className={`hidden md:block absolute left-1/2 transform -translate-x-1/2 ${
                index % 2 === 0 ? '-translate-y-2' : '-translate-y-2'
              }`}>
                <div className={`flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}>
                  {/* Dotted Line */}
                  <div className={`w-20 h-0.5 border-t-2 border-dotted border-primary/60 ${
                    index % 2 === 0 ? 'mr-4' : 'ml-4'
                  }`}></div>
                  
                  {/* Year Badge */}
                  <div className="bg-primary/20 border border-primary/40 rounded-full px-3 py-1 backdrop-blur-sm">
                    <span className="text-primary font-bold text-sm">{exp.year}</span>
                  </div>
                  
                  {/* Dotted Line */}
                  <div className={`w-20 h-0.5 border-t-2 border-dotted border-primary/60 ${
                    index % 2 === 0 ? 'ml-4' : 'mr-4'
                  }`}></div>
                </div>
              </div>

              {/* Content Card */}
              <div className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                index % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
              }`}>
                <div 
                  className="portfolio-card p-6 rounded-xl cursor-pointer group hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 hover:-translate-y-2"
                  onClick={() => openModal(exp)}
                >
                  {/* Header */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                      {exp.title}
                    </h3>
                    <div className="flex items-center text-primary font-semibold mb-2">
                      <span className="text-sm">{exp.company}</span>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="flex flex-col gap-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      {exp.period}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      {exp.location}
                    </div>
                  </div>

                  {/* Call to Action */}
                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/10">
                    <span className="text-sm text-muted-foreground">
                      Clique para mais detalhes
                    </span>
                    <ChevronRight className="w-5 h-5 text-primary group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Modal */}
        <AnimatePresence>
          {selectedExperience && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={closeModal}
            >
              <motion.div
                variants={modalVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="bg-card border border-white/10 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X className="w-6 h-6 text-white" />
                </button>

                {/* Header */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {selectedExperience.title}
                  </h3>
                  <div className="flex items-center text-primary font-semibold mb-4">
                    <span>{selectedExperience.company}</span>
                    {selectedExperience.link && (
                      <a
                        href={selectedExperience.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-2 hover:text-white transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                  
                  {/* Meta Info */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2 text-primary" />
                      {selectedExperience.period}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2 text-primary" />
                      {selectedExperience.location}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="mb-6">
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedExperience.description}
                  </p>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-4">Principais Conquistas:</h4>
                  <ul className="space-y-3">
                    {selectedExperience.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start text-muted-foreground">
                        <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-white font-semibold mb-4">Tecnologias:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedExperience.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-2 bg-primary/20 text-primary text-sm font-medium rounded-full border border-primary/30 hover:bg-primary/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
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

export default Experience;

