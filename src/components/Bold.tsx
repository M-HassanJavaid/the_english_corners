import { cn } from '@/lib/utils';

interface iBold {
    children : string;
    className? : string;
}

const Bold = ({
    children,
    className 
}: iBold) => {
    return (
        <span
            className={
                cn(`text-(--color-secondary) bg-(--color-accent) inline-block p-2 rounded-tr-3xl rounded-bl-3xl m-2`, className)
            } >
            {children}
        </span>
    )
}

export default Bold