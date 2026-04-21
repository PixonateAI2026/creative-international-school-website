import { Route, Routes } from 'react-router-dom';
import Home from '../pages/Home/Home.jsx';
import School from '../pages/About/School.jsx';
import Director from '../pages/About/Director.jsx';
import Principal from '../pages/About/Principal.jsx';
import Faculty from '../pages/About/Faculty.jsx';
import Support from '../pages/About/Support.jsx';
import Disclosure from '../pages/About/Disclosure.jsx';
import LearningSpace from '../pages/LearningSpace/LearningSpace.jsx';
import LearningSpaceDetail from '../pages/LearningSpace/LearningSpaceDetail.jsx';
import Admission from '../pages/Admission/Admission.jsx';
import Careers from '../pages/Careers/Careers.jsx';
import Testimonials from '../pages/Testimonials/Testimonials.jsx';
import Gallery from '../pages/Gallery/Gallery.jsx';
import Contact from '../pages/Contact/Contact.jsx';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about/school" element={<School />} />
      <Route path="/about/director" element={<Director />} />
      <Route path="/about/principal" element={<Principal />} />
      <Route path="/about/faculty" element={<Faculty />} />
      <Route path="/about/support" element={<Support />} />
      <Route path="/about/disclosure" element={<Disclosure />} />
      <Route path="/learning-space" element={<LearningSpace />} />
      <Route path="/learning-space/:slug" element={<LearningSpaceDetail />} />
      <Route path="/admission" element={<Admission />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/testimonials" element={<Testimonials />} />
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/gallery/:slug" element={<Gallery />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}
