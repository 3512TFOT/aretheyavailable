import React from 'react'
import './App.css'

function App() {
  const courses = [
    {
      id: 1,
      title: "Native Mac Apps in Swift Tutorial",
      image: "/swift.png",
      category: "Software",
      price: "Free",
      desc: "Take your dev skills to the next level with this ground-up tutorial on native Mac apps. Enjoy your skills!",
      lessons: 3
    },
    {
      id: 2,
      title: "Best Photography Techniques",
      image: "/photography.png",
      category: "Photography",
      price: "$49.00 USD",
      desc: "Take your dev skills to the next level with this ground-up tutorial on native Mac apps. Enjoy your skills!",
      lessons: 3
    },
    {
      id: 3,
      title: "Brand & Identity Design",
      image: "/branding.png",
      category: "Design",
      price: "$29.00 USD",
      desc: "Take your dev skills to the next level with this ground-up tutorial on native Mac apps. Enjoy your skills!",
      lessons: 5
    }
  ]

  return (
    <div className="app">
      <header style={{ background: '#0a0a0b', padding: '1.5rem 0', textAlign: 'center' }}>
        <span style={{ 
          color: 'white', 
          border: '1px solid #333', 
          padding: '0.5rem 1.5rem', 
          borderRadius: '50px',
          fontSize: '0.9rem',
          fontWeight: '500'
        }}>
          Teacher Detail
        </span>
      </header>
      <nav className="navbar">
        <div className="container nav-content">
          <div className="logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
            </svg>
            Quillow
          </div>
          <ul className="nav-links">
            <li><a href="#">Courses</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">About</a></li>
          </ul>
          <div className="nav-actions">
            <div className="cart-icon">
              🛒
              <span className="cart-badge">1</span>
            </div>
            <button className="btn-primary">Courses</button>
          </div>
        </div>
      </nav>

      <main className="container">
        <section className="hero">
          <div className="avatar-wrapper">
            <img src="/avatar.png" alt="Oğuz Yağız Kara" className="avatar" />
            <div className="verified-badge">✓</div>
          </div>
          <h1 className="profile-name">Oğuz Yağız Kara</h1>
          <p className="profile-title">Product Designer</p>
          
          <div className="social-links">
            <a href="#" className="social-icon">🐦</a>
            <a href="#" className="social-icon">📸</a>
            <a href="#" className="social-icon">🔗</a>
            <a href="#" className="social-icon">✉️</a>
          </div>

          <div className="stats">
            <div className="stat-item">
              👥 357K Total Students
            </div>
            <div className="stat-item">
              ⭐ 105K Reviews
            </div>
          </div>

          <div className="tags">
            <span className="tag">#UI Design</span>
            <span className="tag">#UX Design</span>
            <span className="tag">#Product Design</span>
            <span className="tag">#Flutter</span>
            <span className="tag">#Prototypes</span>
            <span className="tag">#Typography</span>
            <span className="tag">#Design System</span>
          </div>

          <article className="about">
            <h2>About Me</h2>
            <p>
              Sharing who I am, and teaching is where I am at my best, because I've been on both 
              sides of that equation, and getting to deliver useful training is my meaningful way to be 
              a part of the creative community.
            </p>
            <p>
              I've spent a long time watching others learn, and teach, to refine how I work with you to 
              be efficient, useful and, most importantly, memorable. I want you to carry what I've 
              shown you into a bright future.
            </p>
          </article>

          <div className="tabs">
            <button className="tab active">▶️ Courses</button>
            <button className="tab">📄 Articles</button>
          </div>

          <div className="course-grid">
            {courses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-image-wrapper">
                  <img src={course.image} alt={course.title} className="course-image" />
                  <div className="course-overlay">
                    <span className="course-category">{course.category}</span>
                    <span className="course-price">{course.price}</span>
                  </div>
                </div>
                <div className="course-content">
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-desc">{course.desc}</p>
                  <div className="course-instructor">
                    <div className="instructor-info">
                      <img src="/avatar.png" className="instructor-avatar" alt="Avatar" />
                      <span className="instructor-name">by Oğuz Yağız Kara</span>
                    </div>
                    <span className="course-lessons">{course.lessons} Lessons</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <div className="footer-top">
            <div className="footer-brand">
              <div className="logo">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                </svg>
                Quillow
              </div>
              <p>A learning platform powered by Quillow</p>
              <a href="mailto:hello@quillow.edu" className="footer-email">hello@quillow.edu</a>
            </div>
            <div className="footer-column">
              <h4>Platform</h4>
              <ul>
                <li><a href="#">Quillow for Business</a></li>
                <li><a href="#">Teach on Quillow</a></li>
                <li><a href="#">Get the App</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Resources</h4>
              <ul>
                <li><a href="#">Careers</a></li>
                <li><a href="#">Blog</a></li>
                <li><a href="#">Help and Support</a></li>
                <li><a href="#">Affiliate</a></li>
              </ul>
            </div>
            <div className="footer-column">
              <h4>Company</h4>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Contact Us</a></li>
                <li><a href="#">Terms</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>2021 © Quillow Inc.</p>
            <div className="footer-socials">
              <a href="#">📸</a>
              <a href="#">🐦</a>
              <a href="#">🔗</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
