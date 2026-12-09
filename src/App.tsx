import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { JournalPage } from './pages/JournalPage';
import { JournalDetailPage } from './pages/JournalDetailPage';
import { JournalEditorPage } from './pages/JournalEditorPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function NotFoundPage() {
  return (
    <section className="section-block">
      <div className="container">
        <div className="empty-state">
          <span className="index-tag">404</span>
          <h1 style={{ marginTop: '0.65rem' }}>Page Not Found</h1>
          <p>The page you requested does not exist in this portfolio.</p>
          <div style={{ marginTop: '1.25rem' }}>
            <Link to="/" className="btn btn-primary">
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/editor" element={<JournalEditorPage />} />
          <Route path="/journal/editor/:id" element={<JournalEditorPage />} />
          <Route path="/journal/:slug" element={<JournalDetailPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
