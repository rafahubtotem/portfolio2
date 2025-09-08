import React from 'react';
import { GraduationCap, Calendar, Award, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Education = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const education = [
    {
      id: 1,
      degree: 'Bacharelado em Ciência da Computação',
      institution: 'Universidade de São Paulo (USP)',
      period: '2015 - 2019',
      status: 'Concluído',
      description: 'Formação sólida em fundamentos da computação, algoritmos, estruturas de dados e engenharia de software. Participação ativa em projetos de pesquisa e extensão.',
      highlights: [
        'Média geral: 8.7/10',
        'Projeto de TCC em Machine Learning',
        'Monitor de Programação Orientada a Objetos',
        'Participação em 3 projetos de iniciação científica'
      ],
      skills: ['Algoritmos', 'Estruturas de Dados', 'POO', 'Banco de Dados', 'Redes'],
      icon: GraduationCap,
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: 2,
      degree: 'MBA em Gestão de Projetos de TI',
      institution: 'Fundação Getúlio Vargas (FGV)',
      period: '2020 - 2022',
      status: 'Concluído',
      description: 'Especialização em gestão de projetos tecnológicos, metodologias ágeis e liderança de equipes. Foco em estratégia empresarial e inovação digital.',
      highlights: [
        'Certificação PMP',
        'Projeto final: Transformação Digital',
        'Liderança de equipe multidisciplinar',
        'Metodologias Ágeis (Scrum, Kanban)'
      ],
      skills: ['Gestão de Projetos', 'Scrum', 'Liderança', 'Estratégia', 'Inovação'],
      icon: Award,
      color: 'from-green-500 to-teal-600'
    },
    {
      id: 3,
      degree: 'Especialização em Arquitetura de Software',
      institution: 'Instituto Tecnológico de Aeronáutica (ITA)',
      period: '2023 - 2024',
      status: 'Em andamento',
      description: 'Aprofundamento em padrões arquiteturais, microserviços, cloud computing e DevOps. Foco em soluções escaláveis e de alta performance.',
      highlights: [
        'Arquitetura de Microserviços',
        'Cloud Computing (AWS, Azure)',
        'DevOps e CI/CD',
        'Design Patterns Avançados'
      ],
      skills: ['Microserviços', 'Cloud', 'DevOps', 'Arquitetura', 'Performance'],
      icon: BookOpen,
      color: 'from-orange-500 to-red-600'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="education" className="py-20 px-4 bg-muted/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Poppins']">
            Formação <span className="text-gradient">Acadêmica</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Investimento contínuo em conhecimento e desenvolvimento profissional, 
            sempre buscando as melhores práticas e tecnologias emergentes.
          </p>
        </motion.div>

        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8"
        >
          {education.map((edu) => {
            const Icon = edu.icon;
            return (
              <motion.div
                key={edu.id}
                variants={cardVariants}
                className="portfolio-card p-8 rounded-xl group relative overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${edu.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <div className="flex items-center mb-3">
                        <div className={`p-3 rounded-lg bg-gradient-to-br ${edu.color} mr-4`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                          edu.status === 'Concluído' 
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                            : 'bg-orange-500/20 text-orange-400 border border-orange-500/30'
                        }`}>
                          {edu.status}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                        {edu.degree}
                      </h3>
                      <p className="text-primary font-semibold mb-2">
                        {edu.institution}
                      </p>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4 mr-2" />
                        {edu.period}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                    {edu.description}
                  </p>

                  {/* Highlights */}
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3 text-sm">Destaques:</h4>
                    <ul className="space-y-2">
                      {edu.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start text-xs text-muted-foreground">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Skills */}
                  <div>
                    <h4 className="text-white font-semibold mb-3 text-sm">Competências:</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-primary/20 text-primary text-xs font-medium rounded border border-primary/30 hover:bg-primary/30 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="portfolio-card p-8 rounded-xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Compromisso com o <span className="text-gradient">Aprendizado Contínuo</span>
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Além da formação acadêmica formal, mantenho-me constantemente atualizado através de 
              cursos online, conferências, workshops e certificações profissionais. Acredito que 
              o aprendizado contínuo é fundamental para acompanhar a evolução tecnológica e 
              entregar soluções cada vez mais inovadoras.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;

