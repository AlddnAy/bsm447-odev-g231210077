
import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
} from 'react';

import AsyncStorage from '@react-native-async-storage/async-storage';

const SavedContext = createContext(null);

const STORAGE_KEY = '@nobel_saved_laureates';

export function SavedProvider({ children }) {

  const [savedLaureates, setSavedLaureates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [storageError, setStorageError] = useState(null);

  const savingRef = useRef(false);

  // Uygulama açıldığında kayıtları yükle
  useEffect(() => {
    loadSavedLaureates();
  }, []);

  async function loadSavedLaureates() {

    try {
      setIsLoading(true);
      setStorageError(null);

      const storedData =
        await AsyncStorage.getItem(STORAGE_KEY);

      if (storedData !== null) {

        const parsedData = JSON.parse(storedData);

        setSavedLaureates(parsedData);
      }

    } catch (error) {

      console.error('Kayıtlar yüklenemedi:', error);

      setStorageError('Kayıtlar yüklenemedi.');

    } finally {

      setIsLoading(false);
    }
  }

  // Kayıtları kalıcı olarak sakla
  async function updateStorage(newLaureates) {

    if (savingRef.current) {
      return false;
    }

    savingRef.current = true;
    setIsSaving(true);

    try {

      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(newLaureates)
      );

      setSavedLaureates(newLaureates);

      return true;

    } catch (error) {

      console.error('Kayıt işlemi başarısız:', error);

      return false;

    } finally {

      savingRef.current = false;
      setIsSaving(false);
    }
  }

  // Kişinin daha önce kaydedilip kaydedilmediğini kontrol et
  function isSaved(id) {

    return savedLaureates.some(
      (item) => String(item.id) === String(id)
    );
  }

  // Yeni ödül sahibi kaydet
  async function addLaureate(laureate) {

    if (isLoading || storageError || !laureate?.id) {
      return false;
    }

    if (isSaved(laureate.id)) {
      return true;
    }

    const newLaureates = [
      ...savedLaureates,
      laureate,
    ];

    return await updateStorage(newLaureates);
  }

  // Ödül sahibini kaydedilenlerden çıkar
  async function removeLaureate(id) {

    if (isLoading || storageError) {
      return false;
    }

    const newLaureates = savedLaureates.filter(
      (item) => String(item.id) !== String(id)
    );

    return await updateStorage(newLaureates);
  }

  return (
    <SavedContext.Provider
      value={{
        savedLaureates,
        isLoading,
        isSaving,
        storageError,
        loadSavedLaureates,
        isSaved,
        addLaureate,
        removeLaureate,
      }}
    >
      {children}
    </SavedContext.Provider>
  );
}

// Context bilgilerine erişmek için özel Hook
export function useSaved() {

  const context = useContext(SavedContext);

  if (!context) {
    throw new Error(
      'useSaved, SavedProvider içerisinde kullanılmalıdır.'
    );
  }

  return context;
}
