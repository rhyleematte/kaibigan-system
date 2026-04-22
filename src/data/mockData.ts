export const MOCK_DB = {
    users: [
        {
            id: "User_9921",
            alias: "Juan",
            phone_hash: "###", // Masked
            sober_streak: 42,
            status: "Rehab_Ongoing", // Visible to Health
        }
    ],
    reports: [
        {
            id: "Rep_001",
            content: "ENCRYPTED_STRING...", // Only Mayor can decrypt
            timestamp: "2023-10-27T08:00:00Z"
        }
    ],
    police_view: [
        {
            user_id: "User_9921",
            status_check: "GREEN_CHECK" // Derived from status, no names
        }
    ]
};
