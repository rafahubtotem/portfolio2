import React, { useEffect, useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Code, 
  Award, 
  Clock, 
  Star,
  Target,
  Zap,
  Coffee,
  GitBranch
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import CountUp from 'react-countup';

const Metrics = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [startAnimation, setStartAnimation] = useState(false);

  useEffect(() => {
    if (inView) {
      setStartAnimation(true);
    }
  }, [inView]);

  const mainMetrics = [
    {
      id: 1,
      icon: Code,
      value: 50,
      suffix: '+',
      label: 'Projetos Entregues',
      description: 'Aplicações web e mobile desenvolvidas',
      color: 'from-blue-500 to-cyan-500',
      delay: 0
    },
    {
      id: 2,
      icon: Users,
      value: 100000,
      suffix: '+',
      label: 'Usuários Impactados',
      description: 'Pessoas que utilizam minhas soluções',
      color: 'from-green-500 to-emerald-500',
      delay: 0.2
    },
    {
      id: 3,
      icon: TrendingUp,
      value: 95,
      suffix: '%',
      label: 'Taxa de Satisfação',
      description: 'Feedback positivo dos clientes',
      color: 'from-purple-500 to-pink-500',
      delay: 0.4
    },
    {
      id: 4,
      icon: Award,
      value: 15,
      suffix: '+',
      label: 'Certificações',
      description: 'Cursos e certificações técnicas',
      color: 'from-orange-500 to-red-500',
      delay: 0.6
    }
  ];

  const detailedMetrics = [
    {
      category: 'Desenvolvimento',
      metrics: [
        { icon: GitBranch, label: 'Commits no GitHub', value: 2500, suffix: '+' },
        { icon: Code, label: 'Linhas de Código', value: 500000, suffix: '+' },
        { icon: Zap, label: 'APIs Desenvolvidas', value: 25, suffix: '+' },
        { icon: Target, label: 'Bugs Resolvidos', value: 1200, suffix: '+' }
      ]
    },
    {
      category: 'Performance',
      metrics: [
        { icon: Clock, label: 'Tempo Médio de Entrega', value: 85, suffix: '% no prazo' },
        { icon: TrendingUp, label: 'Melhoria de Performance', value: 40, suffix: '% média' },
        { icon: Star, label: 'Avaliação Média', value: 4.8, suffix: '/5.0' },
        { icon: Coffee, label: 'Horas de Código', value: 8000, suffix: '+' }
      ]
    }
  ];

  const achievements = [
    {
      title: 'Desenvolvedor do Ano',
      year: '2023',
      organization: 'Tech Company',
      description: 'Reconhecimento pela excelência técnica e liderança'
    },
    {
      title: 'Melhor Projeto Inovador',
      year: '2023',
      organization: 'Innovation Awards',
      description: 'Projeto de IA que revolucionou o processo interno'
    },
    {
      title: 'Mentor Destaque',
      year: '2022',
      organization: 'Dev Community',
      description: 'Contribuição significativa na formação de novos desenvolvedores'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
    <section id="metrics" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Poppins']">
            Conquistas & <span className="text-gradient">Resultados</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Números que refletem minha dedicação, impacto e crescimento contínuo 
            na área de desenvolvimento de software.
          </p>
        </motion.div>

        {/* Main Metrics */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20"
        >
          {mainMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={metric.id}
                variants={itemVariants}
                className="portfolio-card p-8 rounded-xl text-center group relative overflow-hidden"
              >
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className={`inline-flex p-4 rounded-full bg-gradient-to-br ${metric.color} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="text-4xl font-bold text-white mb-2">
                    {startAnimation ? (
                      <CountUp
                        start={0}
                        end={metric.value}
                        duration={2}
                        delay={metric.delay}
                        separator=","
                      />
                    ) : (
                      '0'
                    )}
                    <span className="text-primary">{metric.suffix}</span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {metric.label}
                  </h3>
                  
                  <p className="text-sm text-muted-foreground">
                    {metric.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Detailed Metrics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20"
        >
          {detailedMetrics.map((category, categoryIndex) => (
            <div key={categoryIndex} className="portfolio-card p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-white mb-8 text-center">
                {category.category}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {category.metrics.map((metric, index) => {
                  const Icon = metric.icon;
                  return (
                    <div key={index} className="text-center group">
                      <div className="inline-flex p-3 rounded-lg bg-primary/20 mb-4 group-hover:bg-primary/30 transition-colors">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      
                      <div className="text-2xl font-bold text-white mb-1">
                        {startAnimation ? (
                          <CountUp
                            start={0}
                            end={typeof metric.value === 'number' ? metric.value : parseFloat(metric.value)}
                            duration={2}
                            delay={categoryIndex * 0.2 + index * 0.1}
                            separator=","
                            decimals={metric.value.toString().includes('.') ? 1 : 0}
                          />
                        ) : (
                          '0'
                        )}
                        <span className="text-primary text-sm ml-1">
                          {metric.suffix}
                        </span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">
                        {metric.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-3xl font-bold text-white mb-8 text-center">
            Reconhecimentos & <span className="text-gradient">Prêmios</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="portfolio-card p-6 rounded-xl text-center group"
              >
                <div className="inline-flex p-3 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Award className="w-6 h-6 text-white" />
                </div>
                
                <h4 className="text-lg font-bold text-white mb-2">
                  {achievement.title}
                </h4>
                
                <div className="text-primary font-semibold mb-2">
                  {achievement.organization} • {achievement.year}
                </div>
                
                <p className="text-sm text-muted-foreground">
                  {achievement.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 1 }}
          className="text-center portfolio-card p-12 rounded-xl"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            Pronto para o <span className="text-gradient">Próximo Desafio</span>
          </h3>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Estes números representam apenas o começo. Estou sempre em busca de novos 
            projetos desafiadores que me permitam crescer e fazer a diferença.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg glow-effect transition-all duration-300"
              onClick={() => {
                const contact = document.querySelector('[href="mailto:contato@email.com"]');
                if (contact) contact.click();
              }}
            >
              Vamos Conversar
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-primary text-primary hover:bg-primary hover:text-white font-semibold rounded-lg transition-all duration-300"
              onClick={() => {
                const projects = document.getElementById('projects');
                if (projects) projects.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Ver Projetos
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Metrics;

