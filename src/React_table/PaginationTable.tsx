import { useMemo } from "react";
import { COLUMNS } from "./Columns";
import { MOCK_DATA } from "./MOCK_DATA";
import "./table.css";

// instace to create table.
import { usePagination, useSortBy, useTable } from "react-table";

const PaginationTable = () => {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);

  // create a table  instance.
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    nextPage,
    previousPage,
    canPreviousPage,
    canNextPage,
    pageOptions,
    state,
    gotoPage,
    pageCount,
    setPageSize,
    prepareRow,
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
    usePagination
  );

  // destrucuture functions from the tableInstance  provided by useTabl
  // create a basic table structure using HTML

  //descructure page index
  const { pageIndex, pageSize } = state;

  return (
    <div>
      <table {...getTableProps()}>
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody {...getTableBodyProps()}>
          {page.map((row) => {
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
      </table>
      <div>
        | Got to age:{" "}
        <input
          type="number"
          defaultValue={pageIndex + 1}
          style={{width:'50px'}}
          onChange={(e) => {
            const pageNumber = e.target.value ? Number(e.target.value) : 0;

            gotoPage(pageNumber);
          }}
    
    />

    <select value={pageSize}  onChange={e => setPageSize(Number(e.target.value))}>{
        [10, 25, 50].map((pageSize) => (
            <option key={pageSize} value={pageSize}>show {pageSize}</option>
        ))
        }

    </select>
        <span>
          Page{" "}
          <strong>
            {pageIndex + 1} of {pageOptions.length}
          </strong>{" "}
        </span>
        <button onClick={() => gotoPage(0)} disabled={!canPreviousPage}>
          {"<<"}
        </button>
        <button onClick={() => previousPage()} disabled={!canPreviousPage}>
          Previous
        </button>
        <button onClick={() => nextPage()} disabled={!canNextPage}>
          Next
        </button>
        <button onClick={() => gotoPage(pageCount - 1)} disabled={!canNextPage}>
          {">>"}
        </button>
      </div>
    </div>
  );
};

export default PaginationTable;
