
const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6" data-aos="fade-right">
            <h1 className="display-4 fw-bold text-white mb-4">
              Hello, I'm <span className="text-warning">Aseel AlMagirah</span>
            </h1>
            <p className="lead text-white mb-4">
              A full-stack web developer specializing in building modern web applications
              using the latest technologies and clean, maintainable code.
            </p>
            <div className="d-flex gap-3 flex-wrap">
              <a href="#projects" className="btn btn-primary btn-lg">
                <i className="fas fa-eye me-2"></i>
                View My Work
              </a>
              <a href="#contact" className="btn btn-outline-light btn-lg">
                <i className="fas fa-envelope me-2"></i>
                Contact Me
              </a>
            </div>
          </div>
          <div className="col-lg-6 text-center" data-aos="fade-left">
            <div className="hero-image">
              <div className="profile-img">
                <i className="fas fa-user fa-8x text-primary"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
