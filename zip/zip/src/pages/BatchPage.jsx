// BatchPage.jsx — redirect shim
// The old /batch route now points to the new BatchDashboard
// This file is kept for backward compatibility
import { Navigate } from 'react-router-dom';
export default function BatchPage() {
  return <Navigate to="/batch" replace />;
}
