// src/pages/SupportPage/components/PaymentFeedbackDialog.tsx
import { useEffect, useMemo, useState } from "react";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import {
    Alert,
    Dialog,
    DialogContent,
    Fade,
    IconButton,
    Stack,
    Typography,
} from "@mui/material";
import type { DialogProps } from "@mui/material/Dialog";

type PaymentType = "donation" | "subscription";
type PaymentResponse = "success" | "cancel";

type PaymentFeedbackDialogProps = {
    type: string | null;
    response: string | null;
    onClose: () => void;
    autoHideDuration?: number;
};

const Transition = Fade;

function isValidType(value: string | null): value is PaymentType {
    return value === "donation" || value === "subscription";
}

function isValidResponse(value: string | null): value is PaymentResponse {
    return value === "success" || value === "cancel";
}

function getDialogContent(type: PaymentType, response: PaymentResponse) {
    if (type === "donation" && response === "success") {
        return {
            severity: "success" as const,
            title: "Donation successful",
            message: "Your donation was completed successfully. Thank you for your support.",
            icon: <CheckCircleRoundedIcon fontSize="large" />,
        };
    }

    if (type === "donation" && response === "cancel") {
        return {
            severity: "info" as const,
            title: "Donation cancelled",
            message: "The donation process was cancelled. No payment was made.",
            icon: <InfoRoundedIcon fontSize="large" />,
        };
    }

    if (type === "subscription" && response === "success") {
        return {
            severity: "success" as const,
            title: "Subscription successful",
            message: "Your supporter subscription was activated successfully.",
            icon: <CheckCircleRoundedIcon fontSize="large" />,
        };
    }

    return {
        severity: "info" as const,
        title: "Subscription cancelled",
        message: "The subscription process was cancelled. No payment was made.",
        icon: <InfoRoundedIcon fontSize="large" />,
    };
}

export function PaymentFeedbackDialog({
                                          type,
                                          response,
                                          onClose,
                                          autoHideDuration = 4500,
                                      }: PaymentFeedbackDialogProps) {
    const isOpen = isValidType(type) && isValidResponse(response);
    const [open, setOpen] = useState(isOpen);

    useEffect(() => {
        setOpen(isOpen);
    }, [isOpen]);

    const content = useMemo(() => {
        if (!isValidType(type) || !isValidResponse(response)) return null;
        return getDialogContent(type, response);
    }, [type, response]);

    useEffect(() => {
        if (!open) return;

        const timer = window.setTimeout(() => {
            setOpen(false);
        }, autoHideDuration);

        return () => window.clearTimeout(timer);
    }, [open, autoHideDuration]);

    const handleClose: DialogProps["onClose"] = () => {
        setOpen(false);
    };

    if (!content) return null;

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            TransitionComponent={Transition}
            transitionDuration={{ enter: 250, exit: 250 }}
            keepMounted={false}
            onTransitionExited={onClose}
            maxWidth="xs"
            fullWidth
            slotProps={{
                backdrop: {
                    sx: {
                        backdropFilter: "blur(2px)",
                        backgroundColor: "rgba(0, 0, 0, 0.25)",
                    },
                },
            }}
            PaperProps={{
                sx: {
                    borderRadius: 3,
                    overflow: "hidden",
                },
            }}
        >
            <DialogContent sx={{ p: 0 }}>
                <Alert
                    severity={content.severity}
                    icon={content.icon}
                    sx={{
                        borderRadius: 0,
                        alignItems: "flex-start",
                        py: 2,
                        px: 2,
                        "& .MuiAlert-icon": {
                            pt: 0.25,
                        },
                    }}
                    action={
                        <IconButton color="inherit" size="small" onClick={() => setOpen(false)}>
                            <CloseRoundedIcon fontSize="small" />
                        </IconButton>
                    }
                >
                    <Stack spacing={0.75}>
                        <Typography variant="h6" fontWeight={700}>
                            {content.title}
                        </Typography>

                        <Typography variant="body2">
                            {content.message}
                        </Typography>

                        <Typography variant="caption" sx={{ opacity: 0.8 }}>
                            This message will close automatically in a few seconds.
                        </Typography>
                    </Stack>
                </Alert>
            </DialogContent>
        </Dialog>
    );
}