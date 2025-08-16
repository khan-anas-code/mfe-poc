import React, { useEffect, useState } from "react";
import Table from "mfeUILibrary/Table";
import InputRenderer from "mfeUILibrary/InputRenderer";
import { useDispatch, useSelector } from "react-redux";
import "./category-listing.scss";
import { Bounce, ToastContainer, toast } from "react-toastify";

const columns: any[] = [
  {
    accessorKey: "name",
    header: "Name",
    editRenderer: InputRenderer,
    editRendererParams: () => ({
      placeholder: "Enter Category Name",
    }),
    viewRenderer: ({ value }: any) => <strong>{value}</strong>,
  },
  {
    id: "action",
    header: "Actions",
    cellRenderer: "action",
  },
];

const CategoryListing = () => {
  const dispatch = useDispatch();
  const [thunks, setThunks] = useState<any>(null);
  const [tableColumn, _setTableColumn] = useState(columns);
  const [rowData, setRowData] = useState<any[]>([]);
  const [backupData, setBackupData] = useState<any[]>([]); 

  const categories = useSelector((state: any) => state.category?.categories || []);
  const loading = useSelector((state: any) => state.category?.loading);
  const error = useSelector((state: any) => state.category?.error);

  useEffect(() => {
    const loadThunks = async () => {
      const categoryRemoteThunks = await import("mfeHost/categoryThunks");
      setThunks(categoryRemoteThunks);
    };
    loadThunks();
  }, []);

  // Fetch categories
  const getAllCategories = () => {
    if (thunks?.fetchCategories) {
      dispatch(thunks.fetchCategories());
    }
  };

  useEffect(() => {
    if (thunks) getAllCategories();
  }, [thunks]);

  useEffect(() => {
    setRowData(categories);
    setBackupData(categories);
  }, [categories]);

  const resetToBackup = () => {
    setRowData([...backupData]);
  };

  const onAction = ({ action, data }: { action: string; data: any }) => {
    switch (action) {
      case "save":
        const payload = { name: data.name };

        if (data.id === "new") {
          dispatch(thunks.addCategoryAsync(payload))
            .unwrap()
            .then(() => {
              toast.success("Category added successfully!");
              getAllCategories();
            })
            .catch((err: any) => {
              toast.error("Failed to add category: " + err);
              resetToBackup();
            });
        } else {
          dispatch(thunks.updateCategoryAsync({ ...payload, id: data.id }))
            .unwrap()
            .then(() => {
              toast.success("Category updated successfully!");
              getAllCategories();
            })
            .catch((err: any) => {
              toast.error("Failed to update category: " + err);
              resetToBackup();
            });
        }
        break;

      case "delete":
        const confirmDelete = confirm(`Do you want to delete "${data?.name}"?`);
        if (confirmDelete) {
          dispatch(thunks.deleteCategoryAsync(data.id))
            .unwrap()
            .then(() => {
              toast.success("Category deleted successfully!");
              getAllCategories();
            })
            .catch((err: any) => {
              toast.error("Failed to delete category: " + err);
              resetToBackup();
            });
        }
        break;

      default:
        break;
    }
  };

  return (
    <div className="category-container">
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {!loading && !error && (
        <Table
          style={{ height: "calc(100vh - 143px)" }}
          columns={tableColumn}
          data={rowData}
          onAction={onAction}
          title="Categories"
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

export default CategoryListing;
