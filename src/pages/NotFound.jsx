import { Link } from 'react-router-dom';

export default function NotFound() {
  return <main className="resource-content"><h1>Page not found</h1><p>The page you requested is unavailable.</p><Link to="/">Predictaf home</Link> · <Link to="/resources">Browse resources</Link></main>;
}
