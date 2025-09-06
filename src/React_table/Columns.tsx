
import { Column } from "react-table";
import { MockDataTypes } from "./MOCK_DATA";


export const COLUMNS: Column<MockDataTypes>[] = [
  {
    Header: "ID", // will show the column label
    accessor: "id", // takes the name passed from the database for the relevant column.
  },
  {
    Header: "First Name",
    accessor: "first_name",
  },
  {
    Header: "Last Name",
    accessor: "last_name",
  },
  {
    Header: "Email",
    accessor: "email",
  },
  {
    Header: "Gender",
    accessor: "gender",
  },
  {
    Header: "Age",
    accessor: "age",
  },
  {
    Header: "Phone",
    accessor: "telephone_number",
  },
];