import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { DEFAULT_SITE_DATA } from '../data/defaultSiteData.ts';
import type { SiteDataSnapshot } from '../types.ts';

interface SiteDataContextValue {
  data: SiteDataSnapshot;
  loading: boolean;
  error: string | null;
  refreshSiteData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | undefined>(undefined);

export function SiteDataProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<SiteDataSnapshot>(DEFAULT_SITE_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshSiteData = useCallback(async () => {
    try {
      setError(null);
      const res = await fetch('/api/site-data');
      if (!res.ok) {
        throw new Error('Unable to load showcase data.');
      }
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('Unexpected response format.');
      }
      const json = (await res.json()) as SiteDataSnapshot;
      if (json && Array.isArray(json.services) && json.services.length > 0) {
        setData(json);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load site data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSiteData();
  }, [refreshSiteData]);

  return (
    <SiteDataContext.Provider
      value={{
        data,
        loading,
        error,
        refreshSiteData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
