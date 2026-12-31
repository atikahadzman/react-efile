interface ModalFooterProps {
    onClose: () => void;
    saving: boolean;
}

function ModalFooter({ onClose, saving }: ModalFooterProps) {
    return (
        <div className="flex items-center justify-end gap-3 border-t border-gray-200 pt-4 md:pt-5">
            <button
                type="button"
                onClick={onClose}
                disabled={saving}
                className="text-gray-700 bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-lg text-sm font-medium px-4 py-2.5"
            >
                Cancel
            </button>

            <button
                type="submit"
                disabled={saving}
                className="text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 rounded-lg text-sm font-medium px-4 py-2.5"
            >
                {saving ? "Saving..." : "Submit"}
            </button>
        </div>
    );
}

export default ModalFooter;