
import { Column } from "react-table";
import { MockDataTypes } from "./MOCK_DATA";


export const COLUMNS: Column<MockDataTypes>[] = [
  {
    Header: "ID", // will show the column label
    Footer: "ID",
    accessor: "id", // takes the name passed from the database for the relevant column.
  },
  {
    Header: "First Name",
    Footer: "First Name",
    accessor: "first_name",
  },
  {
    Header: "Last Name",
    Footer: "Last Name",
    accessor: "last_name",
  },
  {
    Header: "Email",
    Footer: "Email",
    accessor: "email",
  },
  {
    Header: "Gender",
    Footer: "Gender",
    accessor: "gender",
  },
  {
    Header: "Age",
    Footer: "Age",
    accessor: "age",
  },
  {
    Header: "Phone",
    Footer: "Phone",
    accessor: "telephone_number",
  },
];