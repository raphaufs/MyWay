import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PropsWithChildren,
} from "react";

import { loadRemoteData, type RemoteData } from "@/core/services/remoteData.service";

type RemoteDataContextValue = RemoteData & {
  error: string | null;
  loading: boolean;
  reload: () => Promise<void>;
};

const EMPTY_DATA: RemoteData = {
  appointments: [],
  journeyDocuments: [],
  journeys: [],
  patients: [],
  users: [],
};

const RemoteDataContext = createContext<RemoteDataContextValue | null>(null);

export function RemoteDataProvider({ children }: PropsWithChildren) {
  const hasLoaded = useRef(false);
  const [data, setData] = useState<RemoteData>(EMPTY_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!hasLoaded.current) setLoading(true);
    setError(null);
    try {
      setData(await loadRemoteData());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Erro ao carregar dados.");
    } finally {
      hasLoaded.current = true;
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  const value = useMemo(
    () => ({ ...data, error, loading, reload }),
    [data, error, loading, reload],
  );

  return <RemoteDataContext.Provider value={value}>{children}</RemoteDataContext.Provider>;
}

export function useRemoteData() {
  const context = useContext(RemoteDataContext);
  if (!context) throw new Error("useRemoteData deve ser usado dentro de RemoteDataProvider.");
  return context;
}
