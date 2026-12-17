import type { ReactNode } from 'react';
import type { TableProps } from 'antd';
import { Table } from 'antd';
import { Inbox } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { twMerge } from 'tailwind-merge';

export interface SfDataTableOptionsColumn<RecordType extends object = object> {
  title?: ReactNode;
  key?: string;
  width?: number | string;
  fixed?: 'left' | 'right';
  align?: 'left' | 'center' | 'right';
  className?: string;
  render: (record: RecordType, index: number) => ReactNode;
}

export interface SfDataTableProps<RecordType extends object = object> extends TableProps<RecordType> {
  optionsColumn?: SfDataTableOptionsColumn<RecordType>;
  emptyTitle?: ReactNode;
  emptyDescription?: ReactNode;
  emptyState?: ReactNode;
  skeletonRows?: number;
}

const APPLE_EASE = [0.22, 1, 0.36, 1] as const;
const SKELETON_COL_WIDTHS = ['w-2/3', 'w-1/2', 'w-1/3', 'w-1/4'] as const;

const mergePagination = <RecordType extends object>(
  pagination: TableProps<RecordType>['pagination'],
) => {
  if (pagination === false) {
    return false;
  }

  return {
    size: 'small' as const,
    showSizeChanger: false,
    showQuickJumper: false,
    ...pagination,
  };
};

interface ISfTableSkeletonProps {
  columnTitles: ReactNode[];
  rows: number;
  shouldReduceMotion: boolean;
}

const SfTableSkeleton = ({
  columnTitles,
  rows,
  shouldReduceMotion,
}: ISfTableSkeletonProps) => {
  const columnCount = Math.max(columnTitles.length, 3);

  return (
    <motion.div
      key="sf-table-skeleton"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.2, ease: APPLE_EASE }}
      className="overflow-hidden rounded-[var(--radius-sf-xl)] border border-sf-border-subtle/70 bg-white/94 shadow-[var(--shadow-sf-card)] backdrop-blur-md"
      aria-busy="true"
      aria-label="Cargando tabla"
    >
      <div
        className="grid gap-4 border-b border-sf-border-subtle/80 bg-sf-surface-subtle/85 px-5 py-3.5"
        style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: columnCount }).map((_, idx) => (
          <div key={`sk-head-${idx}`} className="flex items-center">
            {columnTitles[idx] ? (
              <span className="truncate text-[11px] font-semibold uppercase tracking-[0.08em] text-sf-text-secondary">
                {columnTitles[idx]}
              </span>
            ) : (
              <div className="h-3 w-20 rounded-full sf-skeleton-shimmer" />
            )}
          </div>
        ))}
      </div>

      <div className="divide-y divide-sf-border-subtle/50">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div
            key={`sk-row-${rowIndex}`}
            className="grid items-center gap-4 px-5 py-4"
            style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: columnCount }).map((__, colIndex) => {
              const widthClass =
                SKELETON_COL_WIDTHS[(rowIndex + colIndex) % SKELETON_COL_WIDTHS.length];
              return (
                <div
                  key={`sk-cell-${rowIndex}-${colIndex}`}
                  className={twMerge('h-3.5 rounded-full sf-skeleton-shimmer', widthClass)}
                />
              );
            })}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

interface ISfTableEmptyStateProps {
  title: ReactNode;
  description: ReactNode;
  shouldReduceMotion: boolean;
}

const SfTableEmptyState = ({
  title,
  description,
  shouldReduceMotion,
}: ISfTableEmptyStateProps) => {
  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0.01 : 0.24, ease: APPLE_EASE }}
      className="flex flex-col items-center justify-center px-6 py-12 text-center"
    >
      <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-sf-bg-light text-sf-text-secondary">
        <Inbox className="size-5" strokeWidth={1.75} aria-hidden />
      </div>
      <p className="text-sm font-medium text-sf-text-main">{title}</p>
      {description && (
        <p className="mt-1 max-w-xs text-xs leading-relaxed text-sf-text-secondary">
          {description}
        </p>
      )}
    </motion.div>
  );
};

export const SfDataTable = <RecordType extends object = object>({
  className,
  pagination,
  optionsColumn,
  columns,
  dataSource,
  loading,
  locale,
  emptyTitle = 'Sin registros',
  emptyDescription = 'No hay datos disponibles para mostrar en este momento.',
  emptyState,
  skeletonRows = 5,
  ...tableProps
}: SfDataTableProps<RecordType>) => {
  const shouldReduceMotion = Boolean(useReducedMotion());

  const isLoading = typeof loading === 'boolean' ? loading : Boolean(loading?.spinning);
  const hasRows = Boolean(dataSource && dataSource.length > 0);
  const showInitialSkeleton = isLoading && !hasRows;

  const normalizedColumns = optionsColumn
    ? [
        ...(columns ?? []),
        {
          key: optionsColumn.key ?? 'options',
          title: optionsColumn.title ?? 'Opciones',
          width: optionsColumn.width ?? 96,
          fixed: optionsColumn.fixed,
          align: optionsColumn.align ?? 'right',
          className: optionsColumn.className,
          render: (_: unknown, record: RecordType, index: number) =>
            optionsColumn.render(record, index),
        },
      ]
    : columns;

  const columnTitles = (normalizedColumns ?? []).map((col) =>
    'title' in col && typeof col.title !== 'function' ? col.title : null,
  );

  const resolvedEmptyState = emptyState ?? (
    <SfTableEmptyState
      title={emptyTitle}
      description={emptyDescription}
      shouldReduceMotion={shouldReduceMotion}
    />
  );

  return (
    <AnimatePresence mode="wait">
      {showInitialSkeleton ? (
        <SfTableSkeleton
          columnTitles={columnTitles}
          rows={skeletonRows}
          shouldReduceMotion={shouldReduceMotion}
        />
      ) : (
        <motion.div
          key="sf-table-content"
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.22, ease: APPLE_EASE }}
          className="relative"
        >
          {isLoading && hasRows && (
            <div
              className="pointer-events-none absolute inset-x-6 top-0 z-10 h-0.5 overflow-hidden rounded-full sf-skeleton-shimmer"
              aria-hidden
            />
          )}
          <Table<RecordType>
            {...tableProps}
            loading={false}
            columns={normalizedColumns}
            dataSource={dataSource}
            pagination={mergePagination(pagination)}
            locale={{ emptyText: resolvedEmptyState, ...locale }}
            className={twMerge(
              'sf-data-table transition-opacity duration-200',
              isLoading && hasRows && 'pointer-events-none opacity-65',
              className,
            )}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
