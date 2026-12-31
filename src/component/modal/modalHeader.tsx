interface ModalHeaderProps {
    modalTitle?: string;
    onClose: () => void;
    saving: boolean;
}

function ModalHeader({ modalTitle, onClose, saving }: ModalHeaderProps) {
    return (
         <div className="flex items-center justify-between border-b border-gray-200 pb-4 md:pb-5">
            <h3 className="text-lg font-semibold text-gray-900">
                {modalTitle}
            </h3>
            <button
                type="button"
                aria-label="Close"
                onClick={onClose}
                disabled={saving}
                className="text-gray-400 hover:text-gray-600 text-xl leading-none"
            >
                &times;
            </button>
        </div>
    );
}

export default ModalHeader;