'use client';

import { createClient } from '@/lib/supabase/client';
import { RealtimeChannel } from '@supabase/supabase-js';
import { useEffect, useState } from 'react';

type TableName = 'agent_heartbeats' | 'agent_tasks' | 'content_packages';

export const useRealtime = <T,>(
  tableName: TableName,
  onDataChange?: (data: T) => void,
  filter?: string
) => {
  const [data, setData] = useState<T | null>(null);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let channel: RealtimeChannel | null = null;

    const subscribe = async () => {
      channel = supabase
        .channel(`${tableName}-changes`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: tableName,
            filter: filter,
          },
          (payload) => {
            if (payload.new) {
              setData(payload.new as T);
              onDataChange?.(payload.new as T);
            }
          }
        )
        .on('system', { event: 'joins' }, () => {
          setIsConnected(true);
        })
        .on('system', { event: 'leaves' }, () => {
          setIsConnected(false);
        })
        .subscribe();
    };

    subscribe();

    return () => {
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [tableName, filter, onDataChange]);

  return { data, isConnected };
};

export const useRealtimeList = <T,>(
  tableName: TableName,
  onDataChange?: (data: T[]) => void,
  filter?: string
) => {
  const [data, setData] = useState<T[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    let channel: RealtimeChannel | null = null;

    const subscribe = async () => {
      channel = supabase
        .channel(`${tableName}-changes-list`)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: tableName,
            filter: filter,
          },
          (payload) => {
            setData((prevData) => {
              let newData = [...prevData];

              if (payload.eventType === 'INSERT' && payload.new) {
                newData = [payload.new as T, ...newData];
              } else if (payload.eventType === 'UPDATE' && payload.new) {
                newData = newData.map((item) =>
                  (item as any).id === (payload.new as any).id ? (payload.new as T) : item
                );
              } else if (payload.eventType === 'DELETE' && payload.old) {
                newData = newData.filter((item) => (item as any).id !== (payload.old as any).id);
              }

              onDataChange?.(newData);
              return newData;
            });
          }
        )
        .on('system', { event: 'joins' }, () => {
          setIsConnected(true);
        })
        .on('system', { event: 'leaves' }, () => {
          setIsConnected(false);
        })
        .subscribe();
    };

    subscribe();

    return () => {
      if (channel) {
        supabase.removeChannel(channel);
      }
    };
  }, [tableName, filter, onDataChange]);

  return { data, isConnected };
};
