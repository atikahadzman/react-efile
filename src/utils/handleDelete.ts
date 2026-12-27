interface HandleDeleteProps<T extends string | number> {
    id: T;
    moduleName: string;
    deleteFunction: (id: T) => Promise<string | boolean | null>;
    setSuccess: (message: string) => void;
    setError: (message: string) => void;
    refetch?: () => Promise<unknown>;
    setSelectedId?: (id: T) => void;
    resetId?: T;
}

export const handleDelete = async <T extends string | number>({
    id,
    moduleName,
    deleteFunction,
    setSuccess,
    setError,
    refetch,
    setSelectedId,
    resetId,
}: HandleDeleteProps<T>) => {
    const confirmed = window.confirm(
        `Are you sure you want to delete this ${moduleName}?`
    );

    if (!confirmed) return;
    try {
        const result = await deleteFunction(id);
        if (result === true) {
            setSuccess(`${moduleName} successfully removed.`);

            if (refetch) {
                await refetch();
            }
        } else {
            setError(
                typeof result === "string"
                    ? result
                    : `Failed to remove ${moduleName}.`
            );
        }
    } catch (err) {
        console.error(`Failed to remove ${moduleName}:`, err);
        setError(`Remove ${moduleName} record failed.`);
    } finally {
        if (setSelectedId && resetId !== undefined) {
            setSelectedId(resetId);
        }
    }
};