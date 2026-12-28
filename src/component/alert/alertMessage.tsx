interface alertMessageProps {
    type: "success" | "error";
    message: string;
}

const styles = {
    success: "bg-green-100 text-green-700",
    error: "bg-red-100 text-red-700",
};

function alertMessage({ type, message }: alertMessageProps) {
    if (!message) return null;

    return <div className={`mb-4 rounded-lg p-3 ${styles[type]}`}>{message}</div>;
}

export default alertMessage;