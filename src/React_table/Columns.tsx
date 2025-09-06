
interface ColumnsTypes{
    Header:string;
    accessors:string
}

export const COLUMNS: ColumnsTypes[] = [
  {
    Header: "ID", // will show the column label
    accessors: "id", // takes the name passed from the database for the relevant column.
  },
  {
    Header: "First Name",
    accessors: "first_name",
  },
  {
    Header: "Last Name",
    accessors: "last_name",
  },
  {
    Header: "Email",
    accessors: "email",
  },
  {
    Header: "Gender",
    accessors: "gender",
  },
  {
    Header: "Age",
    accessors: "age",
  },
  {
    Header: "Phone",
    accessors: "telephone_number",
  },
];