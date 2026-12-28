import PropTypes from 'prop-types';
import first720 from '../assets/registerImage-720.webp';
import first1440 from '../assets/registerImage-1440.webp';
import second720 from '../assets/registerImage2-720.webp';
import second1440 from '../assets/registerImage2-1440.webp';

// A hidden <img> still downloads. Select a local, inline fallback on mobile so
// the decorative desktop photograph never competes with the registration form.
export default function RegistrationBackdrop({ first }) {
  return <picture>
    <source media="(min-width: 1024px)" type="image/webp" srcSet={first ? `${first720} 720w, ${first1440} 1440w` : `${second720} 720w, ${second1440} 1440w`} sizes="50vw" />
    <img src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" alt="" width="1440" height="2048" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
  </picture>;
}
RegistrationBackdrop.propTypes = { first: PropTypes.bool.isRequired };
