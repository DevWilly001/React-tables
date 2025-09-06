import { useMemo } from "react";
import { COLUMNS } from "./Columns";
import { MOCK_DATA } from "./MOCK_DATA";
import "./table.css";

// instace to create table.
import { useSortBy, useTable, useGlobalFilter, useFilters } from "react-table";
import GlobalFilters from "../components/GlobalFilters";

const Filtering = () => {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);

  // create a table  instance.
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    footerGroups,
    state,
    setGlobalFilter,
  } = useTable(
    {
      // here you define the columns and the rows(data)
      // but due to the issue of re-rendering, its recommended you memoize the data before using it here.
      // this is so as to prevent recalculation of the complex sorting functions of react table every time the application re-renders.
      // overcome this by using useMemo();
      columns,
      data,
    },
    // pass the sorting functionality under useTable, in this section.
    useFilters,
    useGlobalFilter,
    useSortBy
  );

  // destrucuture functions from the tableInstance  provided by useTabl
  // create a basic table structure using HTML


  // destrcuture global filter
  const {globalFilter} = state;
  return (
    <div>
        <GlobalFilters filter={globalFilter} setFilter={setGlobalFilter} />
      <table {...getTableProps()}>
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th {...column.getHeaderProps()}>{column.render("Header")}
                <div>{column.canFilter ? column.render('Filter') : null}</div>
                </th>

              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {rows.map((row) => {
            prepareRow(row);

            return (
              <tr {...row.getRowProps()}>
                {row.cells.map((cell) => {
                  return (
                    <td {...cell.getCellProps()}> {cell.render("Cell")}</td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          {footerGroups.map((footerGroup) => (
            <tr {...footerGroup.getFooterGroupProps()}>
              {footerGroup.headers.map((column) => (
                <td {...column.getFooterProps()}>{column.render("Footer")}</td>
              ))}
            </tr>
          ))}
        </tfoot>
      </table>
    </div>
  );
};

export default Filtering;
