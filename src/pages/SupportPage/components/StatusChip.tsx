import { Chip } from "@mui/material";

type StatusChipProps = {
    status?: string | null;
    cancelAtPeriodEnd?: boolean | null;
};

export function StatusChip({ status, cancelAtPeriodEnd }: StatusChipProps) {
    const normalizedStatus = (status ?? "").toLowerCase();

    if (cancelAtPeriodEnd && normalizedStatus === "cancels at period end") {
        return <Chip color="warning" label="Cancels at period end" size="small" />;
    }

    if (normalizedStatus === "active") {
        return <Chip color="success" label="Active" size="small" />;
    }

    if (normalizedStatus === "past due") {
        return <Chip color="warning" label="Past due" size="small" />;
    }

    if (normalizedStatus === "canceled") {
        return <Chip color="default" label="Canceled" size="small" />;
    }

    if (normalizedStatus === "active until period end") {
        return <Chip color="success" label="Active until period end" size="small" />;
    }

    if (normalizedStatus === "free access") {
        return <Chip color="info" label="Free access" size="small" />;
    }

    return <Chip color="default" label={status || "Unknown"} size="small" />;
}
