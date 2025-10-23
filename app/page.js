'use client'

import { useState } from 'react'

export default function Home() {
  const [theme, setTheme] = useState('light')

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark')
    } else {
      setTheme('light')
    }
  }

  return (
    <div className={`container ${theme}`}>
      <header className="header">
        <h1>Theme Switcher App</h1>
        <button className="toggle-button" onClick={toggleTheme}>
          {theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        </button>
      </header>

      <main className="main-content">
        <section className="intro-section">
          <h2>Welcome to Our App</h2>
          <p>
            This is a simple web application that demonstrates light and dark mode functionality.
            You can switch between themes using the button in the header.
          </p>
          <p>
            The app defaults to light mode when you first visit or refresh the page.
            All sections of the page will adapt to your chosen theme for a comfortable viewing experience.
          </p>
        </section>

        <section className="cards-section">
          <h2>Features</h2>
          <div className="cards-grid">
            <div className="card">
              <h3>Easy Theme Switching</h3>
              <p>
                Toggle between light and dark modes with a single click.
                The transition is smooth and instant across all page elements.
              </p>
            </div>

            <div className="card">
              <h3>Clean Design</h3>
              <p>
                A minimalist interface that focuses on readability and user experience.
                Both themes are carefully designed for optimal contrast.
              </p>
            </div>

            <div className="card">
              <h3>Responsive Layout</h3>
              <p>
                The application adapts to different screen sizes while maintaining
                the selected theme across all breakpoints.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>© 2025 Theme Switcher App. Built with Next.js.</p>
      </footer>
    </div>
  )
}

