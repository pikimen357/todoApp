import { 
    collection, 
    addDoc, 
    updateDoc, 
    deleteDoc, 
    doc, 
    getDocs, 
    getDoc, 
    query, 
    serverTimestamp, 
    orderBy 
  } from 'firebase/firestore';
  
  import { db } from './db';
  
  const COLLECTION_NAME = 'todos';
  
  // Create a new todo
  export async function createTodo(todo) {
    try {
      const docRef = await addDoc(collection(db, COLLECTION_NAME), {
        ...todo,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return { id: docRef.id, ...todo };
    } catch (error) {
      console.error('Error adding document: ', error);
      throw error;
    }
  }
  
  // Get all todos
  export async function getAllTodos() {
    try {
      const q = query(collection(db, COLLECTION_NAME), orderBy('createdAt', 'desc'));
      const querySnapshot = await getDocs(q);
      
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        // Convert Firestore Timestamp to string if needed
        createdAt: doc.data().createdAt ? doc.data().createdAt.toDate().toISOString() : null,
        updatedAt: doc.data().updatedAt ? doc.data().updatedAt.toDate().toISOString() : null,
      }));
    } catch (error) {
      console.error('Error getting documents: ', error);
      throw error;
    }
  }
  
  // Get a todo by ID
  export async function getTodoById(id) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      const docSnap = await getDoc(docRef);
      
      if (docSnap.exists()) {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          ...data,
          createdAt: data.createdAt ? data.createdAt.toDate().toISOString() : null,
          updatedAt: data.updatedAt ? data.updatedAt.toDate().toISOString() : null,
        };
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error getting document: ', error);
      throw error;
    }
  }
  
  // Update a todo
  export async function updateTodo(id, updates) {
    try {
      const docRef = doc(db, COLLECTION_NAME, id);
      await updateDoc(docRef, {
        ...updates,
        updatedAt: serverTimestamp()
      });
      return { id, ...updates };
    } catch (error) {
      console.error('Error updating document: ', error);
      throw error;
    }
  }
  
  // Delete a todo
  export async function deleteTodo(id) {
    try {
      await deleteDoc(doc(db, COLLECTION_NAME, id));
      return true;
    } catch (error) {
      console.error('Error deleting document: ', error);
      throw error;
    }
  }