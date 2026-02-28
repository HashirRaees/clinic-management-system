import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Dashboard from './pages/Dashboard'
import PatientProfile from './pages/patient/PatientProfile'
import PatientHistory from './pages/patient/PatientHistory'
import PatientPrescriptions from './pages/patient/PatientPrescriptions'
import AdminPatients from './pages/admin/AdminPatients'
import AdminDoctors from './pages/admin/AdminDoctors'
import AdminReceptionists from './pages/admin/AdminReceptionists'
import AdminSubscriptionPlans from './pages/admin/AdminSubscriptionPlans'
import AdminAnalytics from './pages/admin/AdminAnalytics'
import DoctorAppointments from './pages/doctor/DoctorAppointments'
import DoctorPatientHistory from './pages/doctor/DoctorPatientHistory'
import DoctorAddDiagnosis from './pages/doctor/DoctorAddDiagnosis'
import DoctorWritePrescription from './pages/doctor/DoctorWritePrescription'
import ReceptionistRegisterPatient from './pages/receptionist/ReceptionistRegisterPatient'
import ReceptionistBookAppointment from './pages/receptionist/ReceptionistBookAppointment'
import ReceptionistSchedule from './pages/receptionist/ReceptionistSchedule'
import NavBar from './components/NavBar'
import Toast from './components/Toast'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Toast />
      <NavBar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute Component={Dashboard} />} />
          <Route path="/patient/profile" element={<ProtectedRoute Component={PatientProfile} allowedRoles={['Patient']} />} />
          <Route path="/patient/history" element={<ProtectedRoute Component={PatientHistory} allowedRoles={['Patient']} />} />
          <Route path="/patient/prescriptions" element={<ProtectedRoute Component={PatientPrescriptions} allowedRoles={['Patient']} />} />

          <Route path="/admin/patients" element={<ProtectedRoute Component={AdminPatients} allowedRoles={['Admin']} />} />
          <Route path="/admin/doctors" element={<ProtectedRoute Component={AdminDoctors} allowedRoles={['Admin']} />} />
          <Route path="/admin/receptionists" element={<ProtectedRoute Component={AdminReceptionists} allowedRoles={['Admin']} />} />
          <Route path="/admin/subscription-plans" element={<ProtectedRoute Component={AdminSubscriptionPlans} allowedRoles={['Admin']} />} />
          <Route path="/admin/analytics" element={<ProtectedRoute Component={AdminAnalytics} allowedRoles={['Admin']} />} />

          <Route path="/doctor/appointments" element={<ProtectedRoute Component={DoctorAppointments} allowedRoles={['Doctor']} />} />
          <Route path="/doctor/patient-history" element={<ProtectedRoute Component={DoctorPatientHistory} allowedRoles={['Doctor']} />} />
          <Route path="/doctor/diagnosis" element={<ProtectedRoute Component={DoctorAddDiagnosis} allowedRoles={['Doctor']} />} />
          <Route path="/doctor/prescription" element={<ProtectedRoute Component={DoctorWritePrescription} allowedRoles={['Doctor']} />} />

          <Route path="/receptionist/register-patient" element={<ProtectedRoute Component={ReceptionistRegisterPatient} allowedRoles={['Receptionist']} />} />
          <Route path="/receptionist/book-appointment" element={<ProtectedRoute Component={ReceptionistBookAppointment} allowedRoles={['Receptionist']} />} />
          <Route path="/receptionist/schedule" element={<ProtectedRoute Component={ReceptionistSchedule} allowedRoles={['Receptionist']} />} />

          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
