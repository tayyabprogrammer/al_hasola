import { db, auth } from './config';
import { 
  collection, addDoc, getDocs, getDoc, updateDoc, deleteDoc, doc,
  query, where, orderBy, Timestamp
} from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';

// ==================== AUTHENTICATION ====================

export const adminLogin = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, user: userCredential.user };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const adminLogout = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== JOBS MANAGEMENT ====================

export const addJob = async (jobData) => {
  try {
    const docRef = await addDoc(collection(db, 'jobs'), {
      ...jobData,
      postedDate: new Date().toISOString().split('T')[0],
      createdAt: Timestamp.now()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getJobs = async () => {
  try {
    const q = query(collection(db, 'jobs'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const jobs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: jobs };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateJob = async (jobId, jobData) => {
  try {
    await updateDoc(doc(db, 'jobs', jobId), jobData);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteJob = async (jobId) => {
  try {
    await deleteDoc(doc(db, 'jobs', jobId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};


// ==================== WORKER REGISTRATIONS ====================

export const addWorkerRegistration = async (data) => {
  try {
    const docRef = await addDoc(collection(db, 'workers'), {
      ...data,
      status: 'pending',
      createdAt: Timestamp.now()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getWorkers = async () => {
  try {
    const q = query(collection(db, 'workers'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const workers = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: workers };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateWorkerStatus = async (workerId, status) => {
  try {
    await updateDoc(doc(db, 'workers', workerId), { status });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteWorker = async (workerId) => {
  try {
    await deleteDoc(doc(db, 'workers', workerId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== EMPLOYER INQUIRIES ====================

export const addEmployerInquiry = async (data) => {
  try {
    const docRef = await addDoc(collection(db, 'employers'), {
      ...data,
      status: 'pending',
      createdAt: Timestamp.now()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getEmployerInquiries = async () => {
  try {
    const q = query(collection(db, 'employers'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const inquiries = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: inquiries };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const updateEmployerStatus = async (inquiryId, status) => {
  try {
    await updateDoc(doc(db, 'employers', inquiryId), { status });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== CONTACT MESSAGES ====================

export const addContactMessage = async (data) => {
  try {
    const docRef = await addDoc(collection(db, 'contacts'), {
      ...data,
      status: 'unread',
      createdAt: Timestamp.now()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const getContactMessages = async () => {
  try {
    const q = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    const messages = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return { success: true, data: messages };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const markAsRead = async (contactId) => {
  try {
    await updateDoc(doc(db, 'contacts', contactId), { status: 'read' });
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

export const deleteContact = async (contactId) => {
  try {
    await deleteDoc(doc(db, 'contacts', contactId));
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// ==================== DASHBOARD STATS ====================

export const getDashboardStats = async () => {
  try {
    const jobsSnap = await getDocs(collection(db, 'jobs'));
    const workersSnap = await getDocs(collection(db, 'workers'));
    const employersSnap = await getDocs(collection(db, 'employers'));
    const contactsSnap = await getDocs(collection(db, 'contacts'));
    
    return {
      success: true,
      data: {
        totalJobs: jobsSnap.size,
        totalWorkers: workersSnap.size,
        totalEmployers: employersSnap.size,
        unreadMessages: contactsSnap.docs.filter(d => d.data().status === 'unread').length
      }
    };
  } catch (error) {
    return { success: false, error: error.message };
  }
};