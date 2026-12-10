import { Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { About } from '@/pages/About'
import { Academics } from '@/pages/Academics'
import { Achievements } from '@/pages/Achievements'
import { Admissions } from '@/pages/Admissions'
import { CoCurricular } from '@/pages/CoCurricular'
import { Contact } from '@/pages/Contact'
import { Facilities } from '@/pages/Facilities'
import { Fees } from '@/pages/Fees'
import { Gallery } from '@/pages/Gallery'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { Resources } from '@/pages/Resources'
import { StudentLife } from '@/pages/StudentLife'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="academics" element={<Academics />} />
        <Route path="admissions" element={<Admissions />} />
        <Route path="fees" element={<Fees />} />
        <Route path="achievements" element={<Achievements />} />
        <Route path="facilities" element={<Facilities />} />
        <Route path="co-curricular" element={<CoCurricular />} />
        <Route path="student-life" element={<StudentLife />} />
        <Route path="gallery" element={<Gallery />} />
        <Route path="resources" element={<Resources />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
