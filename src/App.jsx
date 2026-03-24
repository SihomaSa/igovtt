import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Home            from './pages/Home';
import Login           from './pages/Login';
import ServiceDetail   from './pages/ServiceDetail';
import Consent         from './pages/Consent';
import TaskList        from './pages/TaskList';
import BirNumber       from './pages/BirNumber';
import LandlordAgent   from './pages/LandlordAgent';
import PersonalHistory from './pages/PersonalHistory';
import PropertyCategory from './pages/PropertyCategory';
import UploadDocuments from './pages/UploadDocuments';
import Processing      from './pages/Processing';
import PaymentSummary  from './pages/PaymentSummary';
import CardPayment     from './pages/CardPayment';
import Submitted       from './pages/Submitted';
import Feedback        from './pages/Feedback';
import ThankYou        from './pages/ThankYou';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"                  element={<Home />} />
        <Route path="/login"             element={<Login />} />
        <Route path="/service"           element={<ServiceDetail />} />
        <Route path="/consent"           element={<Consent />} />
        <Route path="/tasklist"          element={<TaskList />} />
        <Route path="/bir"               element={<BirNumber />} />
        <Route path="/landlord"          element={<LandlordAgent />} />
        <Route path="/personal-history"  element={<PersonalHistory />} />
        <Route path="/property-category" element={<PropertyCategory />} />
        <Route path="/upload"            element={<UploadDocuments />} />
        <Route path="/processing"        element={<Processing />} />
        <Route path="/payment-summary"   element={<PaymentSummary />} />
        <Route path="/card-payment"      element={<CardPayment />} />
        <Route path="/submitted"         element={<Submitted />} />
        <Route path="/feedback"          element={<Feedback />} />
        <Route path="/thank-you"         element={<ThankYou />} />
        <Route path="*"                  element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
