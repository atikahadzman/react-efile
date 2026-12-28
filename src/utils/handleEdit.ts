interface HandleEditProps<T extends string | number, D> {
    id: T;
    data: D;
    moduleName: string;
    editFunction: (id: T, data: D) => Promise<string | boolean | null>;
    setSuccess: (message: string) => void;
    setError: (message: string) => void;
    refetch?: () => Promise<unknown>;
    setSelectedId?: (id: T) => void;
    resetId?: T;
}

export const handleEdit = async <T extends string | number, D>({
    id,
    data,
    moduleName,
    editFunction,
    setSuccess,
    setError,
    refetch,
}: HandleEditProps<T, D>): Promise<boolean> => {
    try {
        const result = await editFunction(id, data);

        if (result === true) {
            setSuccess(`${moduleName} successfully updated.`);

            if (refetch) await refetch();

            return true;
        }

        setError(
            typeof result === "string"
                ? result
                : `Failed to update ${moduleName}.`
        );

        return false;
    } catch (err) {
        console.error(`Failed to update ${moduleName}:`, err);
        setError(`Update ${moduleName} record failed.`);
        return false;
    }
};