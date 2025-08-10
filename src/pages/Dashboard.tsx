// pages/Dashboard.tsx
import { useState } from "react";
import AddItemDialog from "@/components/AddItemDialog";
import ItemTable from "@/components/ItemTable";
import { toast } from "sonner";
import {
  useTaskAddMutation,
  useTaskDeleteMutation,
  useTaskUpdateMutation,
} from "@/features/auth/authApi";
import type { RootState } from "@/store/store";
import { useSelector } from "react-redux";
import { useTaskGetQuery } from "@/features/auth/authApi";
import type { Task } from "@/types/auth";
import { Button } from "@/components/ui/button";

const Dashboard = () => {
  const [taskAdd] = useTaskAddMutation();
  const { token } = useSelector((state: RootState) => state.auth);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editData, setEditData] = useState<Task | null>(null);

  const { data, isLoading, refetch } = useTaskGetQuery(
    { token: token || "" },
    { refetchOnMountOrArgChange: true }
  );

  const [taskUpdate, { isLoading: updateLoading }] = useTaskUpdateMutation();

  const [taskDelete] = useTaskDeleteMutation();

  const handleFormSubmit = async (data: Task) => {
    if (editData) {
      console.log(editData._id);

      try {
        const response = await taskUpdate({
          _id: editData._id,
          token: token || "",
          isCompleted: data.isCompleted,
        }).unwrap();
        if (response.status) {
          console.log("response", response);
          toast.success("Item updated successfully!");
          await refetch();
        }
      } catch (error: any) {
        console.log("server", error);
        toast.error(error.data.message || "Something went wrong!");
      }
    } else {
      try {
        console.log("token", token);
        const response = await taskAdd({
          title: data.title,
          description: data.description,
          token: token || "",
        }).unwrap();
        if (response.status) {
          console.log("response", response);
          toast.success("Item added successfully!");
          await refetch();
        }
      } catch (error: any) {
        console.log("server", error);
        toast.error(error.data.message || "Something went wrong!");
      }
    }
  };

  const handleDelete = (_id: string) => {
    try {
      taskDelete({ _id, token: token || "" }).unwrap();
      toast.success("Item deleted successfully!");
      refetch();
    } catch (error: any) {
      console.log("server", error);
      toast.error(error.data.message || "Something went wrong!");
    }
  };

  const handleEdit = (data: Task) => {
    console.log(data._id);

    setEditData(data);
    setDialogOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-[inter]">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="sm:text-2xl text-xl font-bold">Dashboard</h2>
          <Button
            onClick={() => {
              setDialogOpen(true);
              setEditData(null);
            }}
          >
            Add Item
          </Button>
          <AddItemDialog
            onAdd={handleFormSubmit}
            open={dialogOpen}
            onOpenChange={setDialogOpen}
            editingData={editData}
            isLoading={updateLoading || isLoading}
          />
        </div>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <ItemTable
            rows={data?.task.task || []}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        )}
      </div>
    </div>
  );
};

export default Dashboard;
