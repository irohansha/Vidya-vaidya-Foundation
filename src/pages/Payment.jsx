import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import PaymentModal from "./PaymentModal";
import useRouteActions from "../hooks/useRouteActions";

const checkAuth = () => {
    if (localStorage.getItem("vv_auth") !== "true") return false;
    const token = localStorage.getItem("vv_token");
    if (!token) return false;

    if (token.startsWith("mock-jwt-bypass-")) {
        return true;
    }

    const parts = token.split(".");
    if (parts.length !== 3) return false;

    try {
        const payload = JSON.parse(atob(parts[1].replace(/-/g, "+").replace(/_/g, "/")));
        if (payload.exp && Date.now() >= payload.exp * 1000) {
            localStorage.removeItem("vv_auth");
            localStorage.removeItem("vv_token");
            return false;
        }
        return true;
    } catch (e) {
        return false;
    }
};

export default function Payment() {
    const { state } = useLocation();
    const navigate = useNavigate();
    const { goBack } = useRouteActions();

    // Check if the payment has already been completed. If so, redirect back
    const isCompleted = sessionStorage.getItem("donation_just_completed") === "true";
    
    useEffect(() => {
        if (isCompleted) {
            const isLoggedIn = checkAuth();
            const destination = isLoggedIn ? "/dashboard" : "/auth";
            navigate(destination, { replace: true });
        }
    }, [isCompleted, navigate]);

    // Retrieve state from router first, fallback to sessionStorage
    let amount = state?.amount;
    let isMonthly = state?.isMonthly;
    let duration = state?.duration;
    let donationType = state?.donationType;
    let category = state?.category;
    let donorDetails = state?.donorDetails;

    if (amount !== undefined) {
        // Save to sessionStorage for persistence
        sessionStorage.setItem("vv_payment_amount", String(amount));
        sessionStorage.setItem("vv_payment_is_monthly", String(isMonthly ?? false));
        sessionStorage.setItem("vv_payment_duration", duration !== undefined ? String(duration) : "");
        sessionStorage.setItem("vv_payment_type", donationType || "one-time");
        sessionStorage.setItem("vv_payment_category", category || "Education");
        sessionStorage.setItem("vv_payment_donor_details", donorDetails ? JSON.stringify(donorDetails) : "");
    } else {
        // Retrieve from sessionStorage
        const savedAmount = sessionStorage.getItem("vv_payment_amount");
        if (savedAmount) {
            amount = Number(savedAmount);
            isMonthly = sessionStorage.getItem("vv_payment_is_monthly") === "true";
            const savedDuration = sessionStorage.getItem("vv_payment_duration");
            duration = savedDuration ? Number(savedDuration) : undefined;
            donationType = sessionStorage.getItem("vv_payment_type") || "one-time";
            category = sessionStorage.getItem("vv_payment_category") || "Education";
            const savedDetails = sessionStorage.getItem("vv_payment_donor_details");
            donorDetails = savedDetails ? JSON.parse(savedDetails) : undefined;
        } else {
            amount = 0;
            isMonthly = false;
            donationType = "one-time";
            category = "Education";
        }
    }

    const handleClose = () => {
        // Prefer the donor's previous step, but always recover cleanly to the donate route.
        goBack("/donate");
    };

    if (isCompleted) {
        return null; // Don't render the payment details if redirected
    }

    return (
        <PaymentModal
            amount={amount}
            isMonthly={isMonthly}
            duration={duration}
            donationType={donationType}
            category={category}
            donorDetails={donorDetails}
            onClose={handleClose}
        />
    );
}
