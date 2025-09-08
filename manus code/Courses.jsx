import React, { useState } from 'react';
import { Award, Clock, Star, Filter, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Button } from '@/components/ui/button';

const Courses = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [activeFilter, setActiveFilter] = useState('all');

  const courses = [
    {
      id: 1,
      title: 'React Advanced Patterns',
      provider: 'Frontend Masters',
      category: 'frontend',
      duration: '8 horas',
      rating: 5,
      certificate: true,
      year: '2024',
      description: 'Padrões avançados em React incluindo Render Props, Higher-Order Components, Context API e Custom Hooks.',
      skills: ['React', 'JavaScript', 'Hooks', 'Context API'],
      link: 'https://frontendmasters.com',
      image: '/api/placeholder/300/200'
    },
    {
      id: 2,
      title: 'AWS Solutions Architect',
      provider: 'Amazon Web Services',
      category: 'cloud',
      duration: '40 horas',
      rating: 5,
      certificate: true,
      year: '2024',
      description: 'Arquitetura de soluções na AWS, incluindo EC2, S3, RDS, Lambda e serviços de rede.',
      skills: ['AWS', 'Cloud', 'Architecture', 'DevOps'],
      link: 'https://aws.amazon.com',
      image: '/api/placeholder/300/200'
    },
    {
      id: 3,
      title: 'Node.js Microservices',
      provider: 'Udemy',
      category: 'backend',
      duration: '25 horas',
      rating: 4,
      certificate: true,
      year: '2023',
      description: 'Desenvolvimento de microserviços com Node.js, Docker, Kubernetes e message brokers.',
      skills: ['Node.js', 'Microservices', 'Docker', 'Kubernetes'],
      link: 'https://udemy.com',
      image: '/api/placeholder/300/200'
    },
    {
      id: 4,
      title: 'UI/UX Design Fundamentals',
      provider: 'Coursera',
      category: 'design',
      duration: '15 horas',
      rating: 5,
      certificate: true,
      year: '2023',
      description: 'Princípios fundamentais de design de interface e experiência do usuário.',
      skills: ['UI/UX', 'Figma', 'Design Systems', 'Prototyping'],
      link: 'https://coursera.org',
      image: '/api/placeholder/300/200'
    },
    {
      id: 5,
      title: 'TypeScript Deep Dive',
      provider: 'Pluralsight',
      category: 'frontend',
      duration: '12 horas',
      rating: 5,
      certificate: true,
      year: '2023',
      description: 'TypeScript avançado, tipos complexos, decorators e integração com frameworks.',
      skills: ['TypeScript', 'JavaScript', 'Types', 'Decorators'],
      link: 'https://pluralsight.com',
      image: '/api/placeholder/300/200'
    },
    {
      id: 6,
      title: 'MongoDB Advanced',
      provider: 'MongoDB University',
      category: 'backend',
      duration: '20 horas',
      rating: 4,
      certificate: true,
      year: '2022',
      description: 'Operações avançadas em MongoDB, agregações, indexação e performance.',
      skills: ['MongoDB', 'NoSQL', 'Database', 'Performance'],
      link: 'https://university.mongodb.com',
      image: '/api/placeholder/300/200'
    }
  ];

  const categories = [
    { id: 'all', label: 'Todos', count: courses.length },
    { id: 'frontend', label: 'Frontend', count: courses.filter(c => c.category === 'frontend').length },
    { id: 'backend', label: 'Backend', count: courses.filter(c => c.category === 'backend').length },
    { id: 'cloud', label: 'Cloud', count: courses.filter(c => c.category === 'cloud').length },
    { id: 'design', label: 'Design', count: courses.filter(c => c.category === 'design').length },
  ];

  const filteredCourses = activeFilter === 'all' 
    ? courses 
    : courses.filter(course => course.category === activeFilter);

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
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      transition: {
        duration: 0.3
      }
    }
  };

  return (
    <section id="courses" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-['Poppins']">
            Cursos & <span className="text-gradient">Certificações</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Investimento contínuo em aprendizado através de cursos especializados 
            e certificações reconhecidas pela indústria.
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
              <Filter className="w-4 h-4 mr-2" />
              {category.label}
              <span className="ml-2 px-2 py-0.5 bg-primary/20 text-xs rounded-full">
                {category.count}
              </span>
            </Button>
          ))}
        </motion.div>

        {/* Courses Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredCourses.map((course) => (
              <motion.div
                key={course.id}
                variants={cardVariants}
                layout
                className="portfolio-card rounded-xl overflow-hidden group"
              >
                {/* Course Image */}
                <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                    <Award className="w-16 h-16 text-primary/50" />
                  </div>
                  {course.certificate && (
                    <div className="absolute top-4 right-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center">
                      <Award className="w-3 h-3 mr-1" />
                      Certificado
                    </div>
                  )}
                </div>

                {/* Course Content */}
                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-2">
                        {course.title}
                      </h3>
                      <p className="text-primary font-semibold text-sm mb-2">
                        {course.provider}
                      </p>
                    </div>
                    <a
                      href={course.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1 text-primary" />
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <Star className="w-4 h-4 mr-1 text-yellow-500" />
                      {course.rating}/5
                    </div>
                    <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                      {course.year}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
                    {course.description}
                  </p>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {course.skills.map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-accent/20 text-accent text-xs font-medium rounded border border-accent/30"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          <div className="text-center portfolio-card p-6 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-2">{courses.length}+</div>
            <div className="text-muted-foreground">Cursos Concluídos</div>
          </div>
          <div className="text-center portfolio-card p-6 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-2">
              {courses.reduce((acc, course) => acc + parseInt(course.duration), 0)}+
            </div>
            <div className="text-muted-foreground">Horas de Estudo</div>
          </div>
          <div className="text-center portfolio-card p-6 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-2">
              {courses.filter(c => c.certificate).length}
            </div>
            <div className="text-muted-foreground">Certificações</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Courses;

