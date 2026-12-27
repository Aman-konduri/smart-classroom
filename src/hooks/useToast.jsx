import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
} from "react";
import Toast from "../components/ui/Toast";
const Context = createContext(null);
export const useToast = () => useContext(Context);
export function ToastProvider({ children }) {
  const [toast, set] = useState(null);
  const notify = useCallback(
    (message, error = false) => set({ message, error }),
    [],
  );
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => set(null), 3200);
      return () => clearTimeout(timer);
    }
  }, [toast]);
  return (
    <Context.Provider value={notify}>
      {children}
      <Toast toast={toast} close={() => set(null)} />
    </Context.Provider>
  );
}
