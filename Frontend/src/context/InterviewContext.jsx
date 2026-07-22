import { createContext, useContext, useState } from "react";
import { generateInterview } from "../services/api";

const InterviewContext = createContext();

export const InterviewProvider = ({ children }) => {

    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(false);

    const generateReport = async (formData) => {

        try {

            setLoading(true);

            const { data } = await generateInterview(formData);

            // Backend returns:
            // {
            //   message: "...",
            //   interviewReport: { ... }
            // }

            setReport(data.interviewReport);

            return {
                success: true,
                data: data.interviewReport,
            };

        } catch (error) {

            return {
                success: false,
                message:
                    error.response?.data?.message ||
                    "Failed to generate interview report",
            };

        } finally {

            setLoading(false);

        }
    };

    return (
        <InterviewContext.Provider
            value={{
                report,
                setReport,
                loading,
                generateReport,
            }}
        >
            {children}
        </InterviewContext.Provider>
    );
};

export const useInterview = () => useContext(InterviewContext);