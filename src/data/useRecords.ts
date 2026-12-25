// The only way pages read and write patient data: users/{uid}/{name}. No mock data, no localStorage.
import { useEffect, useState } from 'react';
import { addDoc, collection, deleteDoc, doc, limit, onSnapshot, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../backend/firebase';
import { useAuth } from '../contexts/AuthContext';

export function useRecords<T extends object>(name: string, max = 200, sortBy = 'createdAt') {
  const { user } = useAuth();
  const uid = user?.id;
  const [items, setItems] = useState<(T & { id: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    setItems([]); setError(''); // never show one account's records to the next
    if (!uid) { setLoading(false); return; }
    setLoading(true);
    return onSnapshot(query(collection(db, 'users', uid, name), orderBy(sortBy, 'desc'), limit(max)),
      s => { setItems(s.docs.map(d => ({ ...(d.data() as T), id: d.id }))); setError(''); setLoading(false); },
      () => { setError('Could not load your data.'); setLoading(false); });
  }, [uid, name, max, sortBy]);
  const ref = () => { if (!uid) throw new Error('Not signed in'); return collection(db, 'users', uid, name); };
  return {
    items, loading, error,
    add: (value: T) => addDoc(ref(), { ...value, createdAt: serverTimestamp() }),
    update: (id: string, value: Partial<T>) => updateDoc(doc(ref(), id), value as object),
    remove: (id: string) => deleteDoc(doc(ref(), id)),
  };
}
