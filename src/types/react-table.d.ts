// import {
//   UseSortByColumnProps,
//   UseSortByInstanceProps,
//   UseSortByOptions,
//   UseSortByState,
// } from "react-table";

// declare module "react-table" {
//   export interface TableOptions<D extends object = {}>
//     extends UseSortByOptions<D> {}

//   export interface TableState<D extends object = {}>
//     extends UseSortByState<D> {}

//   export interface ColumnInstance<D extends object = {}>
//     extends UseSortByColumnProps<D> {}

//   export interface TableInstance<D extends object = {}>
//     extends UseSortByInstanceProps<D> {}
// }

// react-table-config.d.ts
import {
  UseSortByColumnOptions,
  UseSortByColumnProps,
  UseSortByInstanceProps,
  UseSortByOptions,
  UseSortByState,
} from 'react-table';

declare module 'react-table' {
  export interface TableOptions<D extends Record<string, unknown>>
    extends UseSortByOptions<D> {}

  export interface TableInstance<D extends Record<string, unknown> = Record<string, unknown>>
    extends UseSortByInstanceProps<D> {}

  export interface TableState<D extends Record<string, unknown> = Record<string, unknown>>
    extends UseSortByState<D> {}

  export interface ColumnInterface<D extends Record<string, unknown> = Record<string, unknown>>
    extends UseSortByColumnOptions<D> {}

  export interface ColumnInstance<D extends Record<string, unknown> = Record<string, unknown>>
    extends UseSortByColumnProps<D> {}

  export interface HeaderGroup<D extends Record<string, unknown> = Record<string, unknown>>
    extends ColumnInstance<D> {
    getSortByToggleProps: (props?: unknown) => unknown;
    isSorted: boolean;
    isSortedDesc: boolean;
  }
}