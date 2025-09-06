import { useMemo } from "react";
import { COLUMNS } from "./Columns";
import { MOCK_DATA } from "./MOCK_DATA";

// instace to create table.
import { useTable } from "react-table";

const Table = () => {
  const columns = useMemo(() => COLUMNS, []);
  const data = useMemo(() => MOCK_DATA, []);

  // create a table  instance.
  const tableInstance = useTable({
    // here you define the columns and the rows(data)
    // but due to the issue of re-rendering, its recommended you memoize the data before using it here.
    // this is so as to prevent recalculation of the complex sorting functions of react table every time the application re-renders.
    // overcome this by using useMemo();
    columns,
    data,
  });

  // destrucuture functions from the tableInstance  provided by useTable

  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    tableInstance;
  // create a basic table structure using HTML
  return (
    <div>
      <table {...getTableBodyProps()}>
        <thead>
          {headerGroups.map((headerGroup) => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map((column) => (
                <th {...column.getHeaderProps()}>{column.render("Header")}</th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>James </td>
            <td>Martin</td>
          </tr>
          <tr>
            <td>1</td>
            <td>James </td>
            <td>Martin</td>
          </tr>
          <tr>
            <td>1</td>
            <td>James </td>
            <td>Martin</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Table;
