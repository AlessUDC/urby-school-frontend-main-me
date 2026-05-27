import { useEffect } from 'react'
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import './App.css'
import Login from './pages/Login'
import ForgotPassword from './pages/ForgotPassword'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './pages/Dashboard'
import Students from './pages/Students'
import Teachers from './pages/Teachers'
import Courses from './pages/Courses'
import Settings from './pages/Settings'
import AcademicManagement from './pages/AcademicManagement'
import SectionStudents from './pages/SectionStudents'
import SectionCourses from './pages/SectionCourses'
import Enrollment from './pages/Enrollment'
import VirtualClassroom from './pages/VirtualClassroom'
import GradesReport from './pages/GradesReport'
import Announcements from './pages/Announcements'
import AnnouncementDetail from './pages/AnnouncementDetail'
import AnnouncementsLayout from './layouts/AnnouncementsLayout'
import RootConfig from './pages/RootConfig'

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // Root redirect logic based on session
  useEffect(() => {
    const session = localStorage.getItem('avp_session');
    const isAuthRoute = location.pathname === '/login' || location.pathname === '/forgot-password';
    
    // Si no hay sesión y trata de entrar a ruta protegida
    if (!session && !isAuthRoute) {
       navigate('/login', { replace: true });
    }
    // Si hay sesión y trata de entrar al login, mandarlo al inicio (/)
    else if (session && isAuthRoute) {
       navigate('/', { replace: true });
    }
  }, [location.pathname, navigate]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      
      {/* Rutas Autenticadas */}
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/matricula" element={<Enrollment />} />
        <Route path="/cursos" element={<Courses />} />
        <Route path="/alumnos" element={<Students />} />
        <Route path="/profesores" element={<Teachers />} />
        <Route path="/academico/:level" element={<AcademicManagement />} />
        <Route path="/academico/:level/:gradeId/:sectionId/alumnos" element={<SectionStudents />} />
        <Route path="/academico/:level/:gradeId/:sectionId/cursos" element={<SectionCourses />} />
        <Route path="/aula-virtual" element={<VirtualClassroom />} />
        <Route path="/aula-virtual/:courseSlug" element={<VirtualClassroom />} />
        <Route path="/calificaciones" element={<GradesReport />} />
        <Route path="/comunicados" element={<AnnouncementsLayout />}>
          <Route index element={<Announcements />} />
          <Route path=":id" element={<AnnouncementDetail />} />
        </Route>
        <Route path="/root-config" element={<RootConfig />} />
        <Route path="/configuracion" element={<Settings />} />
      </Route>

      {/* Fallback 404 a la raíz */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
