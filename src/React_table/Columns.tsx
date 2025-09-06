
import { Column } from "react-table";
import { MockDataTypes } from "./MOCK_DATA";
import ColumnFilters from "../components/ColumnFilters";


export const COLUMNS: Column<MockDataTypes>[] = [
  {
    Header: "ID", // will show the column label
    Footer: "ID",
    accessor: "id", // takes the name passed from the database for the relevant column.
    Filter: ColumnFilters,
  },
  {
    Header: "First Name",
    Footer: "First Name",
    accessor: "first_name",
    Filter: ColumnFilters,
  },
  {
    Header: "Last Name",
    Footer: "Last Name",
    accessor: "last_name",
    Filter: ColumnFilters,
  },
  {
    Header: "Email",
    Footer: "Email",
    accessor: "email",
    Filter: ColumnFilters,
  },
  {
    Header: "Gender",
    Footer: "Gender",
    accessor: "gender",
    Filter: ColumnFilters,
  },
  {
    Header: "Age",
    Footer: "Age",
    accessor: "age",
    Filter: ColumnFilters,
  },
  {
    Header: "Phone",
    Footer: "Phone",
    accessor: "telephone_number",
    Filter: ColumnFilters,
  },
];