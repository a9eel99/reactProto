const Experience = () => {
  const experiences = [
    {
      title: 'Junior Developer',
      company: 'Nozom Co.',
      year: '2024 - 2025',
      description: 'Built web applications and gained experience in full-stack development By Php Laravel.'
    }
  ];

  return (
    <section id="experience" className="section-padding" role="region" aria-labelledby="experience-title">
      <div className="container">
        <h2 id="experience-title" className="section-title h1">Experience</h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <article className="timeline-item" key={index} data-aos="fade-left" data-aos-delay={index * 200}>
              <h3 className="h4 text-primary">{exp.title}</h3>
              <h4 className="h6 text-muted mb-2">{exp.company}</h4>
              <time className="badge bg-primary mb-2">{exp.year}</time>
              <p>{exp.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Experience;
