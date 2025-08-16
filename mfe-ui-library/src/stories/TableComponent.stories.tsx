import React from "react";
import { Meta, StoryObj } from "@storybook/react";
import { FlexibleColumnDef } from "../components/table/types/table.types";
import InputRenderer from "../components/table/renderers/InputRenderer";
import SelectRenderer from "../components/table/renderers/SelectRenderer";
import TableComponent from "../components/table/Table";

type Product = {
  id: number | string;
  title: string;
  price: number;
  categoryId: number;
};

const mockData: Product[] = [
  { id: 1, title: "Laptop", price: 1200, categoryId: 2 },
  { id: 2, title: "Phone", price: 800, categoryId: 1 },
];

const mockCategories = [
  { id: 1, name: "Electronics" },
  { id: 2, name: "Computers" },
];

const columns: FlexibleColumnDef<Product>[] = [
  {
    accessorKey: "title",
    header: "Product Name",
    editRenderer: InputRenderer,
    editRendererParams: () => ({
      placeholder: "Enter product name",
    }),
    viewRenderer: ({ value }) => <strong>{value}</strong>,
  },
  {
    accessorKey: "price",
    header: "Price",
    editRenderer: InputRenderer,
    editRendererParams: () => ({
      placeholder: "Enter price",
    }),
  },
  {
    accessorKey: "categoryId",
    header: "Category",
    editRenderer: SelectRenderer,
    editRendererParams: () => ({
      returnKey: "id",
      labelKey: "name",
      options: mockCategories,
    }),
    viewRenderer: SelectRenderer,
    viewRendererParams: () => ({
      returnKey: "id",
      labelKey: "name",
      options: mockCategories,
    }),
  },
  {
    id: "action",
    header: "Actions",
    cellRenderer: "action",
  },
];

const meta: Meta<typeof TableComponent<Product>> = {
  title: "Components/TableComponent",
  component: TableComponent,
};

export default meta;

export const Default: StoryObj<typeof TableComponent<Product>> = {
  args: {
    data: mockData,
    columns,
    title: "Product Table",
    onAction: ({ action, data }) => {
      console.log("Action triggered:", action, data);
    },
    onCellValueChange: ({ columnName, data }) => {
      console.log("Cell changed:", columnName, data);
    },
    style: { maxHeight: "400px", overflowY: "auto" },
  },
};
