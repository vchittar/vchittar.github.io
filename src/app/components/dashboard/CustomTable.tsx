"use client";

import { Metadata } from "next";
import React from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableColumn,
  TableRow,
  TableCell,
} from "@nextui-org/table";

export const metadata: Metadata = {
  title: "Dashboard",
};
// const Dashboard = () => {
//   return (
//     <Table removeWrapper aria-label="Expense Table">
//     <TableHeader>
//       <TableColumn>Categories</TableColumn>
//       <TableColumn>Spent</TableColumn>
//       <TableColumn>Left</TableColumn>
//     </TableHeader>
//     <TableBody>
//       <TableRow key="1">
//         <TableCell>Needs</TableCell>
//         <TableCell>
//           <p>hi</p>
//         </TableCell>
//         <TableCell>
//         <p>hi</p>

//         </TableCell>
//       </TableRow>
//       <TableRow key="2">
//         <TableCell>Wants</TableCell>
//         <TableCell>
//         <p>hi</p>

//         </TableCell>
//         <TableCell>
//         <p>hi</p>

//         </TableCell>
//       </TableRow>
//     </TableBody>
//   </Table>
//   )};

const CustomTable = ({}) => {
  return (
    <Table aria-label="Table" topContentPlacement="outside">
      <TableHeader>
        <TableColumn>Name</TableColumn>
        <TableColumn>Role</TableColumn>
        <TableColumn>Status</TableColumn>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>
            <p> HI </p>
          </TableCell>
          <TableCell>
            <p> HI </p>
          </TableCell>
          <TableCell>
            <p> HI </p>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
};

export default CustomTable;
