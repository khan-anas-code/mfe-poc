import React, { useEffect, useState } from "react";
import Table from "mfeUILibrary/Table";
import InputRenderer from "mfeUILibrary/InputRenderer";
import SelectRenderer from "mfeUILibrary/SelectRenderer";
import { useDispatch, useSelector } from "react-redux";
import "./product-listing.scss";
import { Bounce, ToastContainer, toast } from "react-toastify";

const columns: any[] = [
  {
    accessorKey: "title",
    header: "Name",
    editRenderer: InputRenderer,
    editRendererParams: () => ({
      placeholder: "Enter Product Name",
    }),
    viewRenderer: ({ value }: any) => <strong>{value}</strong>,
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
      options: [],
    }),
    viewRenderer: SelectRenderer,
    viewRendererParams: () => ({
      returnKey: "id",
      labelKey: "name",
      options: [],
    }),
  },
  {
    id: "action",
    header: "Actions",
    cellRenderer: "action",
  },
];

const ProductListing = () => {
  const dispatch = useDispatch();
  const [thunks, setThunks] = useState<any>(null);
  const [tableColumn, setTableColumn] = useState(columns);
  const [rowData, setRowData] = useState<any[]>([]);
  const [backupData, setBackupData] = useState<any[]>([]);

  const products = useSelector((state: any) => state.product?.products || []);
  const categories = useSelector((state: any) => state.category?.categories || []);
  const loading = useSelector((state: any) => state.product?.loading);
  const error = useSelector((state: any) => state.product?.error);

  useEffect(() => {
    const loadThunks = async () => {
      const remoteThunks = await import("mfeHost/productThunks");
      const categoryRemoteThunks = await import("mfeHost/categoryThunks");
      setThunks({ ...remoteThunks, ...categoryRemoteThunks });
    };
    loadThunks();
  }, []);

  const getAllProduct = () => {
    if (thunks?.fetchProducts && thunks?.fetchCategories) {
      dispatch(thunks.fetchProducts());
      dispatch(thunks.fetchCategories());
    }
  };

  useEffect(() => {
    if (thunks) getAllProduct();
  }, [thunks]);

  useEffect(() => {
    setRowData(products);
    setBackupData(products);
  }, [products]);

  useEffect(() => {
    setTableColumn((prev) =>
      prev.map((item) =>
        item.accessorKey === "categoryId"
          ? {
              ...item,
              editRendererParams: () => ({
                returnKey: "id",
                labelKey: "name",
                options: categories,
              }),
              viewRendererParams: () => ({
                returnKey: "id",
                labelKey: "name",
                options: categories,
              }),
            }
          : item
      )
    );
  }, [categories]);

  const resetToBackup = () => {
    setRowData([...backupData]);
  };

  const onAction = ({ action, data }: { action: string; data: any }) => {
    switch (action) {
      case "save":
        const payload = {
          title: data.title,
          price: data.price,
          categoryId: Number(data.categoryId),
        };

        if (data.id === "new") {
          dispatch(thunks.addProductAsync(payload))
            .unwrap()
            .then(() => {
              toast.success("Product added successfully!");
              getAllProduct();
            })
            .catch((err: any) => {
              toast.error("Failed to add product: " + err);
              resetToBackup();
            });
        } else {
          dispatch(thunks.updateProductAsync({ ...payload, id: data.id }))
            .unwrap()
            .then(() => {
              toast.success("Product updated successfully!");
              getAllProduct();
            })
            .catch((err: any) => {
              toast.error("Failed to update product: " + err);
              resetToBackup();
            });
        }
        break;

      case "delete":
        const userConfirmed = confirm(`Do you want to delete ${data?.title}?`);
        if (userConfirmed) {
          dispatch(thunks.deleteProductAsync(data.id))
            .unwrap()
            .then(() => {
              toast.success("Product deleted successfully!");
              getAllProduct();
            })
            .catch((err: any) => {
              toast.error("Failed to delete product: " + err);
              resetToBackup();
            });
        }
        break;

      default:
        break;
    }
  };

  const onCellValueChange = ({
    columnName,
    data,
  }: {
    columnName: string;
    data: any;
  }) => {
    const updatedRow = {
      ...data,
      [columnName]: columnName === "categoryId" ? Number(data[columnName]) : data[columnName],
    };
    setRowData((prev) =>
      prev.map((row) => (row.id === data.id ? updatedRow : row))
    );
  };

  return (
    <div className="product-container">
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && (
        <Table
          style={{ height: "calc(100vh - 143px)" }}
          columns={tableColumn}
          data={rowData}
          onAction={onAction}
          onCellValueChange={onCellValueChange}
          title="Products"
        />
      )}

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </div>
  );
};

export default ProductListing;
