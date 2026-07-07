import { create } from 'zustand';

const isValidEcuadorianCedula = (value) => {
  const digits = (value || '').replace(/\D/g, '');
  if (!/^\d{10}$/.test(digits)) return false;

  const province = Number(digits.slice(0, 2));
  const thirdDigit = Number(digits[2]);
  if (province < 1 || province > 24 || thirdDigit > 5) return false;

  const coefficients = [2, 1, 2, 1, 2, 1, 2, 1, 2];
  const sum = coefficients.reduce((total, coefficient, index) => {
    let result = Number(digits[index]) * coefficient;
    if (result >= 10) result -= 9;
    return total + result;
  }, 0);

  const verifier = (10 - (sum % 10)) % 10;
  return verifier === Number(digits[9]);
};

export const useAuthStore = create((set, get) => ({
  // currently logged-in user
  user: JSON.parse(localStorage.getItem('user')) || null,
  isAuthenticated: !!localStorage.getItem('user'),
  // registered users list (persisted). Default demo users provided.
  users: JSON.parse(localStorage.getItem('users')) || [
    { id: 1, username: 'estudiante', password: 'beca123', name: 'Juan Pérez', role: 'student', email: 'estudiante@becas.com', cedula: '1234567890' },
    { id: 2, username: 'admin', password: 'admin123', name: 'Administrador', role: 'admin', email: 'admin@becas.com', cedula: '' },
  ],
  
  login: (username, password) => {
    // Check registered users list first
    const usersList = JSON.parse(localStorage.getItem('users')) || get().users || [];
    const found = usersList.find(u => u.username === username && u.password === password);
    if (found) {
      const sanitized = { ...found };
      delete sanitized.password;
      localStorage.setItem('user', JSON.stringify(sanitized));
      set({ user: sanitized, isAuthenticated: true });
      return sanitized;
    }

    // Fallback: not found or wrong password
    return null;
  },

  // Register a new user and auto-login them
  register: (data) => {
    const usersList = JSON.parse(localStorage.getItem('users')) || get().users || [];
    if (usersList.find(u => u.username === data.username)) {
      return { error: 'El nombre de usuario ya existe' };
    }
    if (!isValidEcuadorianCedula(data.cedula || '')) {
      return { error: 'La cedula ingresada no es valida' };
    }
    if (usersList.find(u => u.cedula && u.cedula === data.cedula)) {
      return { error: 'Ya existe un usuario registrado con esa cedula' };
    }
    const newUser = {
      id: Date.now(),
      username: data.username,
      password: data.password,
      name: data.name,
      role: data.role || 'student',
      email: data.email || '',
      cedula: data.cedula || '',
    };
    const updatedUsers = [...usersList, newUser];
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    set({ users: updatedUsers });

    // Auto-login: store sanitized user (without password) in 'user'
    const sanitized = { ...newUser };
    delete sanitized.password;
    localStorage.setItem('user', JSON.stringify(sanitized));
    set({ user: sanitized, isAuthenticated: true });
    return { user: sanitized };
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
    // Allow doc to include optional helpType and requirementName
    const newDoc = { ...doc, id: Date.now(), uploadedAt: new Date().toISOString(), status: 'en-revision', helpType: doc.helpType || null, requirementName: doc.requirementName || null };
    const docs = [...get().documents, newDoc];
    localStorage.setItem('documents', JSON.stringify(docs));
    set({ documents: docs });
  },
  
  updateDocumentStatus: (id, status) => {
    const docs = get().documents.map(d => d.id === id ? { ...d, status } : d);
    localStorage.setItem('documents', JSON.stringify(docs));
    set({ documents: docs });
  },

  // Replace an existing document's file info (keep id, studentId, helpType, requirementName)
  replaceDocument: (id, newInfo) => {
    const docs = get().documents.map(d => {
      if (d.id !== id) return d;
      const replaced = {
        ...d,
        name: newInfo.name || d.name,
        size: newInfo.size || d.size,
        type: newInfo.type || d.type,
        uploadedAt: new Date().toISOString(),
        status: 'en-revision',
        url: newInfo.url || d.url || null,
      };
      return replaced;
    });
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
