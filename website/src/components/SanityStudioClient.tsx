'use client';

import { useCallback, useMemo, useState } from 'react';
import { NextStudio } from 'next-sanity/studio';
import {
  defineConfig,
  type Config,
  type DocumentActionComponent,
} from 'sanity';
import config from '../../sanity.config';
import { revalidateSanityWorks } from '@/app/studio/actions';

interface SanityStudioClientProps {
  configured: boolean;
}

const SYNC_ACTION_NAMES = new Set(['publish', 'unpublish', 'delete']);

export default function SanityStudioClient({
  configured,
}: SanityStudioClientProps) {
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'synced'>(
    'idle',
  );

  const triggerSync = useCallback(async () => {
    setSyncState('syncing');
    try {
      await revalidateSanityWorks();
      setSyncState('synced');
      window.setTimeout(() => setSyncState('idle'), 2500);
    } catch {
      setSyncState('idle');
    }
  }, []);

  const studioConfig = useMemo(() => {
    const baseConfig = config as Config;
    const prevActions =
      !Array.isArray(baseConfig) ? baseConfig.document?.actions : undefined;

    return defineConfig({
      ...(baseConfig as Exclude<Config, unknown[]>),
      document: {
        ...(!Array.isArray(baseConfig) ? baseConfig.document : undefined),
        actions: (prev, context) => {
          const resolvedPrev =
            typeof prevActions === 'function' ? prevActions(prev, context) : prev;

          return resolvedPrev.map((OriginalAction) => {
            const actionName = OriginalAction.action;
            if (!actionName || !SYNC_ACTION_NAMES.has(actionName)) {
              return OriginalAction;
            }

            const WrappedAction: DocumentActionComponent = (props) => {
              const originalResult = OriginalAction(props);
              if (!originalResult) return originalResult;

              return {
                ...originalResult,
                onHandle: () => {
                  originalResult.onHandle?.();
                  window.setTimeout(() => {
                    void triggerSync();
                  }, 1200);
                },
              };
            };
            WrappedAction.action = actionName;
            WrappedAction.displayName = OriginalAction.displayName;
            return WrappedAction;
          });
        },
      },
    });
  }, [triggerSync]);

  if (!configured) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[var(--site-bg)] px-6 py-16 text-[var(--site-ink)]">
        <div className="max-w-[560px] rounded-[22px] border border-[var(--site-line)] bg-[var(--site-tile)] p-8 sm:p-10">
          <p className="type-eyebrow text-[var(--site-accent)]">
            Sanity Studio Setup Needed
          </p>
          <h1 className="type-h2 mt-3 text-[var(--site-ink)]">
            Connect your Sanity project
          </h1>
          <p className="type-body mt-4 text-[var(--site-grey)]">
            Add{' '}
            <code className="rounded bg-[var(--site-tile-2)] px-1.5 py-0.5 text-[0.88em] text-[var(--site-ink)]">
              NEXT_PUBLIC_SANITY_PROJECT_ID
            </code>{' '}
            and{' '}
            <code className="rounded bg-[var(--site-tile-2)] px-1.5 py-0.5 text-[0.88em] text-[var(--site-ink)]">
              NEXT_PUBLIC_SANITY_DATASET
            </code>{' '}
            inside{' '}
            <code className="rounded bg-[var(--site-tile-2)] px-1.5 py-0.5 text-[0.88em] text-[var(--site-ink)]">
              .env
            </code>{' '}
            or{' '}
            <code className="rounded bg-[var(--site-tile-2)] px-1.5 py-0.5 text-[0.88em] text-[var(--site-ink)]">
              .env.local
            </code>
            , then restart your Next.js dev server to unlock Sanity Studio here.
          </p>
        </div>
      </main>
    );
  }

  return (
    <div className="relative min-h-screen">
      <NextStudio config={studioConfig} />
      <button
        type="button"
        onClick={triggerSync}
        className="fixed right-4 bottom-4 z-[999] inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-[#141314] px-4 py-2 text-[12px] font-medium text-[#f2f2ef] shadow-lg transition-opacity hover:opacity-90"
      >
        <span
          aria-hidden="true"
          className={`h-2 w-2 rounded-full ${
            syncState === 'syncing'
              ? 'bg-amber-400'
              : syncState === 'synced'
                ? 'bg-emerald-400'
                : 'bg-[#74b767]'
          }`}
        />
        <span>
          {syncState === 'syncing'
            ? 'Syncing site...'
            : syncState === 'synced'
              ? 'Site cache synced ✓'
              : 'Sync to site'}
        </span>
      </button>
    </div>
  );
}
