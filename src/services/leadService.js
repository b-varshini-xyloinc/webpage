const STORAGE_KEY = "xylo4ai_leads";

export function saveLead(data) {
    const name = data.name?.trim();
    const email = data.email?.trim();

    if (!name || !email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        throw new Error(
            "Enter a name and valid email address."
        );
    }

    const leads = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "[]"
    );

    const lead = {
        id: crypto.randomUUID(),
        name,
        email: email.toLowerCase(),
        company: data.company || "",
        industry: data.industry || "",
        interestedIn: data.interestedIn || "",
        message: data.message || "",
        status: "new",
        createdAt: new Date().toISOString()
    };

    leads.push(lead);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(leads)
    );

    return {
        message: "Request saved locally on this device."
    };
}