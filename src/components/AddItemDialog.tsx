// components/AddItemDialog.tsx
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import type { Task } from "@/types/auth";

interface AddItemDialogProps {
  onAdd: (data: Task) => void;
  open: boolean;
  onOpenChange: (val: boolean) => void;
  editingData?: Task | null;
  isLoading?: boolean;
}

const AddItemDialog = ({
  onAdd,
  open,
  onOpenChange,
  editingData,
  isLoading,
}: AddItemDialogProps) => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<Task>({
    defaultValues: {
      title: "",
      description: "",
      isCompleted: false,
    },
  });

  useEffect(() => {
    if (editingData) {
      reset({
        title: editingData.title,
        description: editingData.description,
        isCompleted: editingData.isCompleted,
      });
    } else {
      reset();
    }
  }, [editingData, reset]);

  const onSubmit = (data: Task) => {
    onAdd(data);
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[450px]  rounded-xl font-[Inter]">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold tracking-wide">
            {editingData ? "Update Item" : "Add New Item"}
          </DialogTitle>
        </DialogHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-4 space-y-4 w-full"
        >
          <div>
            <Input
              className={`text-sm ${errors.title ? "border-red-500" : ""}`}
              type="text"
              value={watch("title")}
              {...register("title", { required: "Title is required" })}
              placeholder="Title"
            />
            {errors.title && (
              <p className="mt-1 text-xs text-red-500">
                {errors.title.message}
              </p>
            )}
          </div>

          <div>
            <Textarea
              className={`w-full resize-none text-sm break-all whitespace-pre-wrap  ${
                errors.description ? "border-red-500" : ""
              }`}
              value={watch("description")}
              {...register("description", {
                required: "Description is required",
              })}
              placeholder="Description"
              rows={4}
            />
          </div>

          {editingData && (
            <div>
              <Select
                onValueChange={(value) =>
                  setValue("isCompleted", value === "completed" ? true : false)
                }
                defaultValue={
                  editingData.isCompleted ? "completed" : "inprogress"
                }
              >
                <SelectTrigger className="text-sm">
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inprogress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          <Button type="submit" className="w-full text-sm">
            {editingData
              ? isLoading
                ? "Updating..."
                : "Update"
              : isLoading
              ? "Adding..."
              : "Add"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddItemDialog;
