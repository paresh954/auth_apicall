// components/ItemTable.tsx
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import type { Task } from "@/types/auth";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./ui/alert-dialog";

interface ItemTableProps {
  rows: Task[];
  onDelete: (_id: string) => void;
  onEdit: (data: Task) => void;
}

const ItemTable = ({ rows, onDelete, onEdit }: ItemTableProps) => {
  return (
    <div className="border rounded-xl bg-white shadow-sm overflow-hidden font-[Inter] text-sm">
      <Table>
        <TableHeader>
          <TableRow className="border-b bg-slate-200 text-xl">
            <TableHead className="w-[200px] px-4 py-3 text-left font-medium tracking-wide">
              Title
            </TableHead>
            <TableHead className=" px-4 py-3 text-left font-medium tracking-wide">
              Description
            </TableHead>

            <TableHead className="w-[250px] px-4 py-3 text-left font-medium tracking-wide">
              Status
            </TableHead>
            <TableHead className="w-[150px] px-4 py-3 text-center font-medium tracking-wide">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={3}
                className="px-4 py-6 text-center italic opacity-70"
              >
                No data available
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row, index) => (
              <TableRow
                key={index}
                className="border-b hover:bg-muted/40 transition-all odd:bg-muted/60 odd:hover:bg-white"
              >
                <TableCell className="px-4 py-3">{row.title}</TableCell>
                <TableCell className=" px-4 py-3  max-w-[300px] whitespace-normal break-words">
                  {row.description}
                </TableCell>
                <TableCell className="px-4 py-3">
                  {row.isCompleted ? (
                    <span className="text-green-700 py-[1px] w-[100px] bg-green-100 block border-1 rounded-2xl  border-green-600 text-center">
                      Done
                    </span>
                  ) : (
                    <span className="text-yellow-700 py-[1px] w-[100px] bg-yellow-100 block border-1 rounded-2xl  border-yellow-600 text-center">
                      Pending
                    </span>
                  )}
                </TableCell>

                <TableCell className="px-4 py-3 text-center space-x-2">
                  <Button
                    variant="outline"
                    className="text-blue-600 hover:bg-blue-500 hover:text-white border-blue-500  transition-all duration-300 cursor-pointer"
                    onClick={() => onEdit(row)}
                  >
                    Edit
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger className="text-red-600 hover:bg-red-500 hover:text-white  border-1 border-red-500 px-2 rounded-md py-1 transition-all duration-300 cursor-pointer">
                      Delete
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently
                          delete the item.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => onDelete(row._id)}>
                          Yes, delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default ItemTable;
