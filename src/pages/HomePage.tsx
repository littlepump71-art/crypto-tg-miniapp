import React, { useState, useEffect } from 'react';
import Button from '../components/Button';
import '../styles/pages/home.css';

interface DataItem {
  id: number;
  title: string;
  description: string;
}

const HomePage: React.FC = () => {
  const [data, setData] = useState<DataItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch data on component mount
    const fetchData = async () => {
      setIsLoading(true);
      try {
        // Mock data - replace with actual API call
        setData([
          {
            id: 1,
            title: 'Welcome to Modern Web App',
            description: 'This is a modern web application built with React and TypeScript.',
          },
          {
            id: 2,
            title: 'Feature-Rich',
            description: 'Includes components, utilities, and services for rapid development.',
          },
          {
            id: 3,
            title: 'Production Ready',
            description: 'Fully configured with webpack, babel, and TypeScript.',
          },
        ]);
        setError(null);
      } catch (err) {
        setError('Failed to load data');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleRefresh = () => {
    // Trigger data refresh
    window.location.reload();
  };

  return (
    <main className="home-page">
      <div className="container">
        <section className="hero">
          <h1>Welcome to Your Modern Web App</h1>
          <p>
            A fully configured, production-ready web application with React, TypeScript, and modern
            tooling.
          </p>
          <Button onClick={handleRefresh} variant="primary" size="large">
            Get Started
          </Button>
        </section>

        {error && <div className="alert alert-danger">{error}</div>}

        {isLoading ? (
          <div className="loading">Loading data...</div>
        ) : (
          <section className="features">
            <h2>Features</h2>
            <div className="features-grid">
              {data.map((item) => (
                <article key={item.id} className="feature-card">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        <section className="cta">
          <h2>Ready to Build?</h2>
          <p>Start building your next project with this solid foundation.</p>
          <Button variant="success">Create Your Project</Button>
        </section>
      </div>
    </main>
  );
};

export default HomePage;
