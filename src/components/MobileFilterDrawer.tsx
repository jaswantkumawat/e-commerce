import Filters from "./Filters";

interface MobileFiltersDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileFiltersDrawer({
  open,
  onClose,
}: MobileFiltersDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 lg:hidden">
      <div className="absolute left-0 top-0 h-full w-72 bg-white p-5 overflow-y-auto">

        <div className="flex justify-between items-center mb-6">
          <h2 className="font-semibold text-lg">Filters</h2>

          <button
            onClick={onClose}
            className="text-lg"
          >
            ✕
          </button>
        </div>

        <Filters />

      </div>
    </div>
  );
}