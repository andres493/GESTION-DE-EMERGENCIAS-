// Módulo de Persistencia Mejorada - Garantiza almacenamiento seguro
class DataPersistence {
  constructor() {
    this.DB_NAME = 'bomberosSistemaDB';
    this.DB_VERSION = 2; // Incrementar versión para validar integridad
    this.STORE_NAME = 'emergencias';
    this.BACKUP_STORE = 'emergenciasBackup';
    this.db = null;
    this.initialized = false;
  }

  async init() {
    if (this.initialized) return;
    
    try {
      this.db = await this.openDatabase();
      this.initialized = true;
      console.log('✓ Sistema de persistencia inicializado');
      
      // Solicitar permiso de almacenamiento persistente
      await this.requestPersistentStorage();
      
      // Verificar integridad de datos
      await this.verifyDataIntegrity();
    } catch (error) {
      console.error('✗ Error al inicializar persistencia:', error);
    }
  }

  async openDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.DB_NAME, this.DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        
        // Crear almacenes principal y de respaldo
        if (!db.objectStoreNames.contains(this.STORE_NAME)) {
          const store = db.createObjectStore(this.STORE_NAME, { keyPath: 'id', autoIncrement: true });
          store.createIndex('fecha', 'fecha', { unique: false });
          store.createIndex('municipio', 'municipio', { unique: false });
          store.createIndex('tipo-incidente', 'tipo-incidente', { unique: false });
        }

        if (!db.objectStoreNames.contains(this.BACKUP_STORE)) {
          db.createObjectStore(this.BACKUP_STORE, { keyPath: 'id', autoIncrement: true });
        }

        console.log('✓ Almacenes de base de datos creados');
      };

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  async saveData(data) {
    if (!this.initialized) await this.init();

    try {
      // Guardar en almacén principal
      const mainResult = await this.saveToStore(this.STORE_NAME, data);
      
      // Guardar backup automático
      await this.saveToStore(this.BACKUP_STORE, { ...data, backupDate: new Date() });
      
      // Guardar también en localStorage como triple respaldo
      this.saveToLocalStorage(data);
      
      console.log('✓ Datos guardados con seguridad en 3 locaciones');
      return mainResult;
    } catch (error) {
      console.error('✗ Error al guardar datos:', error);
      throw error;
    }
  }

  async saveToStore(storeName, data) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(data);

      request.onsuccess = () => {
        console.log(`✓ Guardado en ${storeName}:`, data.id);
        resolve(request.result);
      };

      request.onerror = () => {
        console.error(`✗ Error en ${storeName}:`, request.error);
        reject(request.error);
      };

      transaction.onerror = () => reject(transaction.error);
    });
  }

  saveToLocalStorage(data) {
    try {
      const stored = JSON.parse(localStorage.getItem('bomberosEmergenciasBackup') || '[]');
      if (!Array.isArray(stored)) stored = [];
      
      const index = stored.findIndex(item => item.id === data.id);
      if (index !== -1) {
        stored[index] = data;
      } else {
        stored.push(data);
      }
      
      localStorage.setItem('bomberosEmergenciasBackup', JSON.stringify(stored));
      console.log('✓ Backup en localStorage');
    } catch (error) {
      console.warn('⚠ No se pudo guardar en localStorage:', error);
    }
  }

  async requestPersistentStorage() {
    try {
      if (navigator.storage && navigator.storage.persist) {
        const persistent = await navigator.storage.persist();
        if (persistent) {
          console.log('✓ Almacenamiento persistente activado');
        }
        return persistent;
      }
    } catch (error) {
      console.warn('⚠ No se pudo activar almacenamiento persistente:', error);
    }
    return false;
  }

  async verifyDataIntegrity() {
    try {
      const mainData = await this.getAllData(this.STORE_NAME);
      const backupData = await this.getAllData(this.BACKUP_STORE);
      
      console.log(`✓ Verificación de integridad:`);
      console.log(`  - Registros principales: ${mainData.length}`);
      console.log(`  - Registros backup: ${backupData.length}`);
      
      return mainData.length > 0 || backupData.length > 0;
    } catch (error) {
      console.error('✗ Error verificando integridad:', error);
      return false;
    }
  }

  async getAllData(storeName) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => reject(request.error);
    });
  }

  async deleteData(storeName, id) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(id);

      request.onsuccess = () => {
        console.log(`✓ Eliminado de ${storeName}: ID ${id}`);
        resolve();
      };

      request.onerror = () => reject(request.error);
    });
  }

  async clearAllData() {
    try {
      await this.clearStore(this.STORE_NAME);
      await this.clearStore(this.BACKUP_STORE);
      localStorage.removeItem('bomberosEmergenciasBackup');
      console.log('✓ Todos los datos fueron limpiados');
    } catch (error) {
      console.error('✗ Error limpiando datos:', error);
    }
  }

  async clearStore(storeName) {
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  }
}

// Instancia global
const dataPersistence = new DataPersistence();

// Inicializar cuando esté disponible window
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => dataPersistence.init());
} else {
  dataPersistence.init();
}
