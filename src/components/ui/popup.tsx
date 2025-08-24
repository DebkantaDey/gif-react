import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react"; // Optional: for close icon

function ClassModal({ open:any, onClose:any, selectedClass:any }) {
  return (
    <Dialog.Root open={open} onOpenChange={onClose}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50" />
        <Dialog.Content className="fixed z-50 top-1/2 left-1/2 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-[#FFF9EA] p-6 focus:outline-none">
          <Dialog.Close className="absolute top-2 right-2 text-gray-500 hover:text-gray-700">
            <X size={20} />
          </Dialog.Close>

          {selectedClass?.image && (
            <img
              src={selectedClass.image}
              alt={selectedClass.title}
              className="w-full h-48 object-cover rounded-xl"
            />
          )}

          <div className="mt-4 font-bold text-lg text-right">
            {selectedClass?.title ?? "Title"}
          </div>
          <div className="text-sm text-right text-gray-600">
            {selectedClass?.teacher ?? "Teacher"}
          </div>
          <div className="mt-3 text-sm text-right">
            <span className="font-semibold">שעה:</span> {selectedClass?.time ?? ""}
          </div>

          {selectedClass?.joinNow && (
            <button className="mt-4 w-full bg-[#4659f7] text-white py-2 rounded">
              הצטרף עכשיו
            </button>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
