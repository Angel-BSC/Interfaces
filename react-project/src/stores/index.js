import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  isAuthenticated: !!localStorage.getItem('user'),
  
  login: (username, password) => {
    // If a user object for this username is already persisted, prefer it
    const persisted = JSON.parse(localStorage.getItem('user'));
    if (persisted && persisted.username === username) {
      // basic password check (kept for demo purposes)
      if (password === (username === 'estudiante' ? 'beca123' : 'admin123')) {
        set({ user: persisted, isAuthenticated: true });
        return persisted;
      }
      return null;
    }

    // default demo users (first-time login)
    const users = {
      estudiante: { id: 1, username: 'estudiante', name: 'Juan Pérez', role: 'student', email: 'estudiante@becas.com', cedula: '1234567890' },
      admin: { id: 2, username: 'admin', name: 'Administrador', role: 'admin', email: 'admin@becas.com', cedula: '' },
    };

    const user = users[username];
    if (user && password === (username === 'estudiante' ? 'beca123' : 'admin123')) {
      localStorage.setItem('user', JSON.stringify(user));
      set({ user, isAuthenticated: true });
      return user;
    }
    return null;
  },
  
  updateUser: (updates) => {
    set(state => {
      const updated = { ...state.user, ...updates };
      localStorage.setItem('user', JSON.stringify(updated));
      return { user: updated };
    });
  },
  
  logout: () => {
    localStorage.removeItem('user');
    set({ user: null, isAuthenticated: false });
  },
}));

export const useApplicationStore = create((set, get) => ({
  applications: JSON.parse(localStorage.getItem('applications')) || [],
  
  addApplication: (app) => {
    const newApp = { ...app, id: Date.now(), createdAt: new Date().toISOString() };
    const apps = [...get().applications, newApp];
    localStorage.setItem('applications', JSON.stringify(apps));
    set({ applications: apps });
    return newApp;
  },
  
  updateApplication: (id, updates) => {
    const apps = get().applications.map(app => app.id === id ? { ...app, ...updates } : app);
    localStorage.setItem('applications', JSON.stringify(apps));
    set({ applications: apps });
  },
  
  deleteApplication: (id) => {
    const apps = get().applications.filter(app => app.id !== id);
    localStorage.setItem('applications', JSON.stringify(apps));
    set({ applications: apps });
  },
  
  getStudentApplications: (studentId) => {
    return get().applications.filter(app => app.studentId === studentId);
  },
}));

export const useNotificationStore = create((set, get) => ({
  notifications: JSON.parse(localStorage.getItem('notifications')) || [],
  
  addNotification: (notif) => {
    const newNotif = { ...notif, id: Date.now() };
    const notifs = [...get().notifications, newNotif];
    localStorage.setItem('notifications', JSON.stringify(notifs));
    set({ notifications: notifs });
  },
  
  removeNotification: (id) => {
    const notifs = get().notifications.filter(n => n.id !== id);
    localStorage.setItem('notifications', JSON.stringify(notifs));
    set({ notifications: notifs });
  },
}));

export const useConvocatoriaStore = create((set, get) => ({
  convocatorias: JSON.parse(localStorage.getItem('convocatorias')) || [
    { id: 1, title: 'Convocatoria 2026-1', startDate: '2026-03-01', endDate: '2026-06-30', status: 'active', requirements: ['Notas', 'Comprobante ingresos'] },
  ],
  
  addConvocatoria: (conv) => {
    const newConv = { ...conv, id: Date.now() };
    const convs = [...get().convocatorias, newConv];
    localStorage.setItem('convocatorias', JSON.stringify(convs));
    set({ convocatorias: convs });
  },
  
  updateConvocatoria: (id, updates) => {
    const convs = get().convocatorias.map(c => c.id === id ? { ...c, ...updates } : c);
    localStorage.setItem('convocatorias', JSON.stringify(convs));
    set({ convocatorias: convs });
  },
}));

export const useDocumentStore = create((set, get) => ({
  documents: JSON.parse(localStorage.getItem('documents')) || [],
  
  addDocument: (doc) => {
    const newDoc = { ...doc, id: Date.now(), uploadedAt: new Date().toISOString(), status: 'en-revision' };
    const docs = [...get().documents, newDoc];
    localStorage.setItem('documents', JSON.stringify(docs));
    set({ documents: docs });
  },
  
  updateDocumentStatus: (id, status) => {
    const docs = get().documents.map(d => d.id === id ? { ...d, status } : d);
    localStorage.setItem('documents', JSON.stringify(docs));
    set({ documents: docs });
  },

  deleteDocument: (id) => {
    const docs = get().documents.filter(d => d.id !== id);
    localStorage.setItem('documents', JSON.stringify(docs));
    set({ documents: docs });
  },

  getStudentDocuments: (studentId) => {
    return get().documents.filter(d => d.studentId === studentId);
  },

  getAllDocuments: () => {
    return get().documents;
  },
}));

export const useRequisitosStore = create((set, get) => ({
  requisitos: JSON.parse(localStorage.getItem('requisitos')) || [
    { id: 1, helpType: 'Beca completa', requirements: ['Certificado de notas', 'Comprobante de ingresos', 'Matricula vigente'] },
    { id: 2, helpType: 'Beca parcial', requirements: ['Certificado de notas', 'Comprobante de ingresos'] },
    { id: 3, helpType: 'Transporte', requirements: ['Matricula vigente'] },
  ],
  
  updateRequisitos: (nuevosRequisitos) => {
    localStorage.setItem('requisitos', JSON.stringify(nuevosRequisitos));
    set({ requisitos: nuevosRequisitos });
  },
  
  getRequiredDocsCount: (helpType) => {
    const req = get().requisitos.find(r => r.helpType === helpType);
    return req ? req.requirements.length : 0;
  },
  
  getRequirements: (helpType) => {
    const req = get().requisitos.find(r => r.helpType === helpType);
    return req ? req.requirements : [];
  },
  
  getAllHelpTypes: () => {
    return get().requisitos.map(r => r.helpType);
  },
}));

export const usePaymentStore = create((set, get) => ({
  payments: JSON.parse(localStorage.getItem('payments')) || [],
  
  addPayment: (payment) => {
    const newPayment = { ...payment, id: Date.now(), date: new Date().toISOString() };
    const payments = [...get().payments, newPayment];
    localStorage.setItem('payments', JSON.stringify(payments));
    set({ payments });
    return newPayment;
  },
  
  getStudentPayments: (studentId) => {
    return get().payments.filter(p => p.studentId === studentId);
  },
  
  getAllPayments: () => {
    return get().payments;
  },
}));
