import { useId } from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
  const titleId = useId();
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-[#172a32]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative mx-4 w-full max-w-md rounded-xl border border-[#dce5e7] bg-[#fbfcfa] p-6 shadow-[0_24px_80px_rgba(23,42,50,0.24)]"
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2
            id={titleId}
            className="text-lg font-semibold tracking-tight text-[#172a32]"
          >
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-xl leading-none text-[#60727a] transition-colors hover:bg-[#f0f5f4] hover:text-[#172a32] focus-visible:ring-2 focus-visible:ring-[#237c78] focus-visible:ring-offset-2"
          >
            <span className="sr-only">Close dialog</span>
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <div>{children}</div>
      </div>
    </div>
  );
};

export default Modal;
