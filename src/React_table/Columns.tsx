
interface ColumnsTypes{
    Header:string;
    accessor:string
}

export const COLUMNS: ColumnsTypes[] = [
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